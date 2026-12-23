package org.openbioacoustics.mobile

import android.content.Context
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.UUID
import javax.crypto.AEADBadTagException

@RunWith(AndroidJUnit4::class)
class EncryptedChunkWriterInstrumentedTest {
    @Test
    fun roundTripAndTamperDetectionUseAndroidKeystore() {
        val context: Context = InstrumentationRegistry.getInstrumentation().targetContext
        val directory = File(context.cacheDir, "oba-crypto-test-${UUID.randomUUID()}")
        check(directory.mkdirs())
        try {
            val samples = ShortArray(48_000 * 10) { (it % 2048 - 1024).toShort() }
            EncryptedChunkWriter(directory, 48_000, 10).use { it.write(samples, 0, samples.size) }
            val file = directory.listFiles()!!.single { it.extension == "oba" }
            val verified = EncryptedChunkReader.read(file)
            assertEquals(48_000, verified.sampleRate)
            assertEquals(1, verified.channelCount)
            assertEquals(16, verified.bitsPerSample)
            assertEquals(1, verified.chunkIndex)
            val expected = ByteBuffer.allocate(samples.size * 2).order(ByteOrder.LITTLE_ENDIAN)
            samples.forEach { expected.putShort(it) }
            assertArrayEquals(expected.array(), verified.pcm)

            val tampered = File(directory, "tampered.oba")
            val corrupt = file.readBytes()
            corrupt[50] = (corrupt[50].toInt() xor 0x01).toByte()
            tampered.writeBytes(corrupt)
            assertThrows(AEADBadTagException::class.java) { EncryptedChunkReader.read(tampered) }
        } finally {
            directory.deleteRecursively()
        }
    }
}