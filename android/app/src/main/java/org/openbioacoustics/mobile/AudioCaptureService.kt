package org.openbioacoustics.mobile

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Intent
import android.content.pm.ServiceInfo
import android.graphics.drawable.Icon
import android.media.AudioFormat
import android.media.AudioManager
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
        private const val PREFS = "capture_state"
        private const val KEY_STATE = "state"
        private const val KEY_STATE_TIME = "state_time_ms"
        private val SAMPLE_RATES = intArrayOf(48_000, 44_100, 16_000)
    }

    @Volatile private var running = false
    @Volatile private var recorder: AudioRecord? = null
    private var worker: Thread? = null
    private var writer: EncryptedChunkWriter? = null
    private var recordingCallback: AudioManager.AudioRecordingCallback? = null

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
            var selectedRecorder: AudioRecord? = null
            var selectedRate = 0
            var bufferBytes = 0
            for (rate in SAMPLE_RATES) {
                val minBytes = AudioRecord.getMinBufferSize(
                    rate,
                    AudioFormat.CHANNEL_IN_MONO,
                    AudioFormat.ENCODING_PCM_16BIT
                )
                if (minBytes <= 0) continue
                val candidateBufferBytes = maxOf(minBytes * 2, rate * 2)
                val candidate = runCatching {
                    AudioRecord(
                        MediaRecorder.AudioSource.MIC,
                        rate,
                        AudioFormat.CHANNEL_IN_MONO,
                        AudioFormat.ENCODING_PCM_16BIT,
                        candidateBufferBytes
                    )
                }.getOrNull() ?: continue
                if (candidate.state == AudioRecord.STATE_INITIALIZED) {
                    selectedRecorder = candidate
                    selectedRate = candidate.sampleRate
                    bufferBytes = candidateBufferBytes
                    break
                }
                candidate.release()
            }
            localRecorder = checkNotNull(selectedRecorder) {
                "No supported PCM capture rate found (48 kHz, 44.1 kHz, 16 kHz)"
            }
            recorder = localRecorder
            val outputDir = File(filesDir, "encrypted-recordings")
            writer = EncryptedChunkWriter(outputDir, selectedRate, 10)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val callback = object : AudioManager.AudioRecordingCallback() {
                    override fun onRecordingConfigChanged(configs: MutableList<android.media.AudioRecordingConfiguration>) {
                        val silenced = localRecorder?.activeRecordingConfiguration?.isClientSilenced == true
                        publishState(if (silenced) "recording:$selectedRate:silenced" else "recording:$selectedRate")
                    }
                }
                localRecorder.registerAudioRecordingCallback(mainExecutor, callback)
                recordingCallback = callback
            }
            localRecorder.startRecording()
            val initialSilenced = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                localRecorder.activeRecordingConfiguration?.isClientSilenced == true
            } else false
            publishState(if (initialSilenced) "recording:$selectedRate:silenced" else "recording:$selectedRate")
            val samples = ShortArray(bufferBytes / 2)
            var lastHeartbeat = System.currentTimeMillis()
            while (running) {
                val count = localRecorder.read(samples, 0, samples.size, AudioRecord.READ_BLOCKING)
                if (count > 0) {
                    writer?.write(samples, 0, count)
                    val now = System.currentTimeMillis()
                    if (now - lastHeartbeat >= 5_000) {
                        persistState("recording:$selectedRate")
                        lastHeartbeat = now
                    }
                } else if (count < 0) {
                    // AudioRecord.stop() may unblock READ_BLOCKING with a negative status.
                    // Treat it as an error only when capture was not intentionally stopped.
                    if (running) throw IllegalStateException("AudioRecord read failed: $count")
                    break
                }
            }
        } catch (failure: Throwable) {
            terminalState = "error:${failure.javaClass.simpleName}:${failure.message ?: "unknown"}"
            publishState(terminalState)
        } finally {
            running = false
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                runCatching { recordingCallback?.let { localRecorder?.unregisterAudioRecordingCallback(it) } }
            }
            recordingCallback = null
            runCatching { localRecorder?.stop() }
            runCatching { localRecorder?.release() }
            recorder = null
            runCatching { writer?.close() }
            writer = null
            worker = null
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

    private fun persistState(state: String) {
        getSharedPreferences(PREFS, MODE_PRIVATE).edit()
            .putString(KEY_STATE, state)
            .putLong(KEY_STATE_TIME, System.currentTimeMillis())
            .apply()
    }

    private fun publishState(state: String) {
        persistState(state)
        sendBroadcast(Intent(ACTION_STATE).setPackage(packageName).putExtra(EXTRA_STATE, state))
        val text = when {
            state.startsWith("recording:") -> "录音正在本机加密保存"
            state.endsWith(":silenced") -> "系统正在静音录音输入，请检查麦克风隐私设置或其他录音应用"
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
        val stopIntent = Intent(this, AudioCaptureService::class.java).setAction(ACTION_STOP)
        val stopPendingIntent = PendingIntent.getService(
            this, NOTIFICATION_ID, stopIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val openIntent = packageManager.getLaunchIntentForPackage(packageName)
        val openPendingIntent = openIntent?.let {
            PendingIntent.getActivity(
                this, NOTIFICATION_ID + 1, it,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
        }
        return builder
            .setSmallIcon(android.R.drawable.ic_btn_speak_now)
            .setContentTitle("OpenBioAcoustics")
            .setContentText(text)
            .setContentIntent(openPendingIntent)
            .addAction(Notification.Action.Builder(Icon.createWithResource(this, android.R.drawable.ic_media_pause), "停止录音", stopPendingIntent).build())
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
