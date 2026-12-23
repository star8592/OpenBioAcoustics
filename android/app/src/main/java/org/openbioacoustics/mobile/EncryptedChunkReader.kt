package org.openbioacoustics.mobile

import java.io.File
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.SecretKey

internal data class VerifiedAudioChunk(
    val sampleRate: Int,
    val channelCount: Int,
    val bitsPerSample: Int,
    val recordedAtEpochMs: Long,
    val chunkIndex: Int,
    val pcm: ByteArray
)

internal object EncryptedChunkReader {
    fun read(file: File, keyAlias: String = "oba.audio.capture.v1"): VerifiedAudioChunk {
        val bytes = file.readBytes()
        require(bytes.size >= 38 + 16) { "Encrypted chunk is truncated" }
        val header = ByteBuffer.wrap(bytes).order(ByteOrder.BIG_ENDIAN)
        val magic = ByteArray(4).also { header.get(it) }
        require(magic.contentEquals(byteArrayOf('O'.code.toByte(), 'B'.code.toByte(), 'A'.code.toByte(), '1'.code.toByte()))) {
            "Unknown encrypted chunk format"
        }
        val version = header.get().toInt() and 0xff
        require(version == 1) { "Unsupported encrypted chunk version: $version" }
        val sampleRate = header.int
        val channels = header.short.toInt() and 0xffff
        val bitsPerSample = header.short.toInt() and 0xffff
        val ivLength = header.get().toInt() and 0xff
        require(ivLength in 12..16) { "Invalid GCM IV length" }
        val iv = ByteArray(ivLength).also { header.get(it) }
        val recordedAt = header.long
        val chunkIndex = header.int
        val headerLength = header.position()
        require(headerLength + 16 <= bytes.size) { "Encrypted chunk has no complete authentication tag" }
        val store = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        val key = store.getKey(keyAlias, null) as? SecretKey
            ?: throw IllegalStateException("Local encryption key is unavailable")
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.DECRYPT_MODE, key, javax.crypto.spec.GCMParameterSpec(128, iv))
        cipher.updateAAD(bytes, 0, headerLength)
        val pcm = cipher.doFinal(bytes, headerLength, bytes.size - headerLength)
        require(sampleRate in 8_000..96_000 && channels == 1 && bitsPerSample == 16) {
            "Unsupported PCM format in encrypted chunk"
        }
        require(pcm.size % (channels * (bitsPerSample / 8)) == 0) { "PCM payload is not frame-aligned" }
        return VerifiedAudioChunk(sampleRate, channels, bitsPerSample, recordedAt, chunkIndex, pcm)
    }
}