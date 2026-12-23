package org.openbioacoustics.mobile

import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

class AndroidProjectContractTest {
    @Test fun projectDeclaresMicrophoneForegroundService() {
        val manifest = File("src/main/AndroidManifest.xml").readText()
        assertTrue(manifest.contains("FOREGROUND_SERVICE_MICROPHONE"))
        assertTrue(manifest.contains("foregroundServiceType=\"microphone\""))
        assertTrue(manifest.contains("RECORD_AUDIO"))
    }

    @Test fun appHasNoNetworkPermissionOrUploadEndpoint() {
        val manifest = File("src/main/AndroidManifest.xml").readText()
        assertTrue(!manifest.contains("android.permission.INTERNET"))
        val sources = File("src/main/java").walkTopDown().filter { it.isFile }.joinToString("\n") { it.readText() }
        assertTrue(!sources.contains("HttpURLConnection"))
        assertTrue(!sources.contains("OkHttpClient"))
        assertTrue(!sources.contains("https://"))
    }

    @Test fun audioIsChunkedAndEncrypted() {
        val writer = File("src/main/java/org/openbioacoustics/mobile/EncryptedChunkWriter.kt").readText()
        assertTrue(writer.contains("AES/GCM/NoPadding"))
        assertTrue(writer.contains("updateAAD"))
        assertTrue(writer.contains(".partial"))
        assertTrue(writer.contains(".oba"))
        assertTrue(writer.contains("fd.sync()"))
    }
}
