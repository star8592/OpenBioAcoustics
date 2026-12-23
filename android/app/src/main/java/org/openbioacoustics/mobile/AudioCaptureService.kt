package org.openbioacoustics.mobile

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Intent
import android.content.pm.ServiceInfo
import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder
import android.os.Build
import android.os.IBinder
import android.os.Process
import java.io.File
import kotlin.concurrent.thread

class AudioCaptureService : Service() {
    companion object {
        const val ACTION_START = "org.openbioacoustics.mobile.START_CAPTURE"
        const val ACTION_STOP = "org.openbioacoustics.mobile.STOP_CAPTURE"
        const val ACTION_STATE = "org.openbioacoustics.mobile.CAPTURE_STATE"
        const val EXTRA_STATE = "state"
        private const val CHANNEL_ID = "oba_audio_capture"
        private const val NOTIFICATION_ID = 4101
        private const val SAMPLE_RATE = 48_000
    }

    @Volatile private var running = false
    @Volatile private var recorder: AudioRecord? = null
    private var worker: Thread? = null
    private var writer: EncryptedChunkWriter? = null

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        createNotificationChannel()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_STOP -> {
                stopCapture()
                return START_NOT_STICKY
            }
            ACTION_START, null -> startCapture()
            else -> stopSelf(startId)
        }
        return START_NOT_STICKY
    }

    private fun startCapture() {
        if (running) return
        if (checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            publishState("permission_denied")
            stopSelf()
            return
        }
        val notification = buildNotification("正在准备本机录音")
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            startForeground(
                NOTIFICATION_ID,
                notification,
                ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE
            )
        } else {
            startForeground(NOTIFICATION_ID, notification)
        }
        running = true
        worker = thread(name = "oba-audio-capture") {
            Process.setThreadPriority(Process.THREAD_PRIORITY_AUDIO)
            captureLoop()
        }
    }

    private fun captureLoop() {
        var localRecorder: AudioRecord? = null
        var terminalState = "stopped"
        try {
            val minBytes = AudioRecord.getMinBufferSize(
                SAMPLE_RATE,
                AudioFormat.CHANNEL_IN_MONO,
                AudioFormat.ENCODING_PCM_16BIT
            )
            check(minBytes > 0) { "This device does not support the requested PCM capture format" }
            val bufferBytes = maxOf(minBytes * 2, SAMPLE_RATE * 2)
            localRecorder = AudioRecord(
                MediaRecorder.AudioSource.MIC,
                SAMPLE_RATE,
                AudioFormat.CHANNEL_IN_MONO,
                AudioFormat.ENCODING_PCM_16BIT,
                bufferBytes
            )
            check(localRecorder.state == AudioRecord.STATE_INITIALIZED) { "AudioRecord initialization failed" }
            recorder = localRecorder
            val outputDir = File(filesDir, "encrypted-recordings")
            writer = EncryptedChunkWriter(outputDir, SAMPLE_RATE, 10)
            localRecorder.startRecording()
            publishState("recording")
            val samples = ShortArray(bufferBytes / 2)
            while (running) {
                val count = localRecorder.read(samples, 0, samples.size, AudioRecord.READ_BLOCKING)
                if (count > 0) writer?.write(samples, 0, count)
                else if (count < 0) throw IllegalStateException("AudioRecord read failed: $count")
            }
        } catch (failure: Throwable) {
            terminalState = "error:${failure.javaClass.simpleName}:${failure.message ?: "unknown"}"
            publishState(terminalState)
        } finally {
            running = false
            runCatching { localRecorder?.stop() }
            runCatching { localRecorder?.release() }
            recorder = null
            runCatching { writer?.close() }
            writer = null
            publishState(terminalState)
            stopForeground(STOP_FOREGROUND_REMOVE)
            stopSelf()
        }
    }

    private fun stopCapture() {
        running = false
        runCatching { recorder?.stop() }
        if (worker == null) {
            stopForeground(STOP_FOREGROUND_REMOVE)
            stopSelf()
        }
        // The capture thread finalizes its current authenticated chunk and stops the service.
    }

    private fun publishState(state: String) {
        sendBroadcast(Intent(ACTION_STATE).setPackage(packageName).putExtra(EXTRA_STATE, state))
        val text = when {
            state == "recording" -> "录音正在本机加密保存"
            state.startsWith("error:") -> "录音异常：请检查应用"
            else -> "录音已停止"
        }
        val manager = getSystemService(NotificationManager::class.java)
        if (running) manager.notify(NOTIFICATION_ID, buildNotification(text))
    }

    private fun buildNotification(text: String): Notification {
        val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            Notification.Builder(this, CHANNEL_ID)
        } else {
            @Suppress("DEPRECATION") Notification.Builder(this)
        }
        return builder
            .setSmallIcon(android.R.drawable.ic_btn_speak_now)
            .setContentTitle("OpenBioAcoustics")
            .setContentText(text)
            .setOngoing(running)
            .build()
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "呼吸声学录音",
                NotificationManager.IMPORTANCE_LOW
            ).apply { description = "用户主动开始的本机呼吸声学录音" }
            getSystemService(NotificationManager::class.java).createNotificationChannel(channel)
        }
    }

    override fun onDestroy() {
        stopCapture()
        super.onDestroy()
    }
}
