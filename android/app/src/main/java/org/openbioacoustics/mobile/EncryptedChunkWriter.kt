package org.openbioacoustics.mobile

import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import java.io.File
import java.io.FileOutputStream
import java.io.FilterOutputStream
import java.io.OutputStream
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.security.KeyStore
import java.util.UUID
import javax.crypto.Cipher
import javax.crypto.CipherOutputStream
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey

internal class EncryptedChunkWriter(
    private val directory: File,
    private val sampleRate: Int,
    private val chunkSeconds: Int = 10
) : AutoCloseable {
    private val keyAlias = "oba.audio.capture.v1"
    private val key: SecretKey = loadOrCreateKey()
    private val maxSamples = sampleRate * chunkSeconds
    private var sampleCount = 0
    private var chunkIndex = 0
    private var fileOutput: FileOutputStream? = null
    private var cipherOutput: CipherOutputStream? = null
    private var temporaryFile: File? = null
    private var finalFile: File? = null
    private val sessionId = UUID.randomUUID().toString()

    init {
        require(sampleRate in 8_000..96_000)
        require(chunkSeconds in 1..60)
        check(directory.exists() || directory.mkdirs()) { "Cannot create private recording directory" }
    }

    @Synchronized
    fun write(samples: ShortArray, offset: Int, length: Int) {
        require(offset >= 0 && length >= 0 && offset + length <= samples.size)
        var cursor = offset
        var remaining = length
        while (remaining > 0) {
            if (cipherOutput == null) openChunk()
            val take = minOf(remaining, maxSamples - sampleCount)
            val bytes = ByteBuffer.allocate(take * 2).order(ByteOrder.LITTLE_ENDIAN)
            for (i in cursor until cursor + take) bytes.putShort(samples[i])
            cipherOutput!!.write(bytes.array())
            cursor += take
            remaining -= take
            sampleCount += take
            if (sampleCount == maxSamples) closeChunk()
        }
    }

    @Synchronized
    override fun close() {
        if (cipherOutput != null) closeChunk()
    }

    private fun openChunk() {
        chunkIndex++
        sampleCount = 0
        val stem = "${sessionId}_${chunkIndex.toString().padStart(5, '0')}"
        val temp = File(directory, "$stem.partial")
        val completed = File(directory, "$stem.oba")
        val fos = FileOutputStream(temp)
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, key)
        val iv = cipher.iv
        val header = ByteBuffer.allocate(4 + 1 + 4 + 2 + 2 + 1 + iv.size + 8 + 4)
            .order(ByteOrder.BIG_ENDIAN)
            .put(byteArrayOf('O'.code.toByte(), 'B'.code.toByte(), 'A'.code.toByte(), '1'.code.toByte()))
            .put(1)
            .putInt(sampleRate)
            .putShort(1)
            .putShort(16)
            .put(iv.size.toByte())
            .put(iv)
            .putLong(System.currentTimeMillis())
            .putInt(chunkIndex)
            .array()
        cipher.updateAAD(header)
        fos.write(header)
        val nonClosing = object : FilterOutputStream(fos) {
            override fun close() { flush() }
        }
        fileOutput = fos
        cipherOutput = CipherOutputStream(nonClosing, cipher)
        temporaryFile = temp
        finalFile = completed
    }

    private fun closeChunk() {
        val cipherStream = cipherOutput ?: return
        val fos = fileOutput ?: return
        val temp = temporaryFile ?: return
        val completed = finalFile ?: return
        try {
            cipherStream.close() // writes and authenticates the GCM tag
            fos.fd.sync()
            fos.close()
            check(temp.renameTo(completed)) { "Could not atomically finalize encrypted chunk" }
        } catch (failure: Throwable) {
            runCatching { fos.close() }
            temp.delete()
            throw failure
        } finally {
            cipherOutput = null
            fileOutput = null
            temporaryFile = null
            finalFile = null
            sampleCount = 0
        }
    }

    private fun loadOrCreateKey(): SecretKey {
        val store = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        (store.getKey(keyAlias, null) as? SecretKey)?.let { return it }
        val generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
        generator.init(
            KeyGenParameterSpec.Builder(
                keyAlias,
                KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
            )
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .setKeySize(256)
                .setRandomizedEncryptionRequired(true)
                .build()
        )
        return generator.generateKey()
    }
}
