package org.openbioacoustics.mobile

import android.Manifest
import android.app.Activity
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import java.io.File

class MainActivity : Activity() {
    private lateinit var status: TextView
    private lateinit var startButton: Button
    private lateinit var stopButton: Button
    private var receiverRegistered = false

    private val stateReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            val state = intent?.getStringExtra(AudioCaptureService.EXTRA_STATE) ?: return
            status.text = when {
                state.startsWith("recording:") -> {
                    val rate = state.substringAfter(":").substringBefore(":")
                    val warning = if (state.endsWith(":silenced")) "警告：Android 音频框架正在静音输入，请检查麦克风隐私设置或并发录音。" else ""
                    "录音中：PCM $rate Hz / 16-bit / 单声道\n$warning\n每10秒生成一个独立 AES-GCM 加密文件。"
                }
                state == "stopped" -> "录音已停止。已完成的加密分段保存在本机。"
                state == "permission_denied" -> "未获得麦克风权限，录音未启动。"
                state.startsWith("error:") -> "录音失败：$state"
                else -> state
            }
            val active = state.startsWith("recording:")
            startButton.isEnabled = !active
            stopButton.isEnabled = active
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        buildScreen()
        val filter = IntentFilter(AudioCaptureService.ACTION_STATE)
        if (Build.VERSION.SDK_INT >= 33) {
            registerReceiver(stateReceiver, filter, Context.RECEIVER_NOT_EXPORTED)
        } else {
            @Suppress("DEPRECATION") registerReceiver(stateReceiver, filter)
        }
        receiverRegistered = true
        status.text = "研究原型。录音仅在用户主动操作后开始，保存在本机加密目录，不会上传。"
    }

    override fun onResume() {
        super.onResume()
        restoreCaptureState()
    }

    private fun restoreCaptureState() {
        val prefs = getSharedPreferences("capture_state", MODE_PRIVATE)
        val state = prefs.getString("state", "idle") ?: "idle"
        val stateTime = prefs.getLong("state_time_ms", 0L)
        val fresh = System.currentTimeMillis() - stateTime <= 15_000L
        val partialCount = File(filesDir, "encrypted-recordings").listFiles()?.count { it.extension == "partial" } ?: 0
        val recoveryNote = if (partialCount > 0) "\n发现 $partialCount 个未完成加密分段，已保留待检查，不会作为有效录音。" else ""
        when {
            state.startsWith("recording:") && fresh -> {
                val rate = state.substringAfter(":").substringBefore(":")
                val warning = if (state.endsWith(":silenced")) "警告：Android 音频框架正在静音输入，请检查麦克风隐私设置或并发录音。\n" else ""
                status.text = "${warning}录音中：PCM $rate Hz / 16-bit / 单声道\n可通过应用或持续通知停止录音。"
                startButton.isEnabled = false
                stopButton.isEnabled = true
            }
            state.startsWith("recording:") -> {
                status.text = "检测到上次录音可能异常中断。未完成分段已保留，不能作为有效录音；请先检查文件，再开始新录音。$recoveryNote"
                startButton.isEnabled = true
                stopButton.isEnabled = false
            }
            state.startsWith("error:") -> {
                status.text = "上次录音异常：$state"
                startButton.isEnabled = true
                stopButton.isEnabled = false
            }
            else -> {
                if (state == "stopped") status.text = "录音已停止。已完成的加密分段保存在本机。$recoveryNote"
                else if (partialCount > 0) status.text = "发现未完成录音分段，已保留待检查。$recoveryNote"
                startButton.isEnabled = true
                stopButton.isEnabled = false
            }
        }
    }

    private fun buildScreen() {
        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(36, 48, 36, 36)
        }
        val title = TextView(this).apply {
            text = "OpenBioAcoustics"
            textSize = 26f
        }
        val subtitle = TextView(this).apply {
            text = "人体呼吸声学 · 本机研究采集"
            textSize = 16f
            setPadding(0, 12, 0, 24)
        }
        status = TextView(this).apply {
            textSize = 15f
            setPadding(0, 12, 0, 24)
        }
        startButton = Button(this).apply {
            text = "开始录音"
            setOnClickListener { requestCapturePermissionAndStart() }
        }
        stopButton = Button(this).apply {
            text = "停止录音"
            isEnabled = false
            setOnClickListener { stopCapture() }
        }
        val notice = TextView(this).apply {
            text = "请保持自然呼吸，不要为了录音刻意诱发咳嗽或喘鸣。研究用途，不用于诊断或治疗建议。"
            textSize = 13f
            setPadding(0, 28, 0, 0)
        }
        layout.addView(title)
        layout.addView(subtitle)
        layout.addView(status)
        layout.addView(startButton)
        layout.addView(stopButton)
        layout.addView(notice)
        setContentView(layout)
    }

    private fun requestCapturePermissionAndStart() {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            val permissions = if (Build.VERSION.SDK_INT >= 33) {
                arrayOf(Manifest.permission.RECORD_AUDIO, Manifest.permission.POST_NOTIFICATIONS)
            } else {
                arrayOf(Manifest.permission.RECORD_AUDIO)
            }
            requestPermissions(permissions, REQUEST_CAPTURE)
            return
        }
        startCaptureService()
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == REQUEST_CAPTURE) {
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                startCaptureService()
            } else {
                status.text = "麦克风权限未授予，未开始录音。"
            }
        }
    }

    private fun startCaptureService() {
        val intent = Intent(this, AudioCaptureService::class.java).setAction(AudioCaptureService.ACTION_START)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) startForegroundService(intent) else startService(intent)
        status.text = "正在启动录音服务……"
        startButton.isEnabled = false
    }

    private fun stopCapture() {
        startService(Intent(this, AudioCaptureService::class.java).setAction(AudioCaptureService.ACTION_STOP))
        status.text = "正在停止并完成当前加密分段……"
        stopButton.isEnabled = false
    }

    override fun onDestroy() {
        if (receiverRegistered) unregisterReceiver(stateReceiver)
        super.onDestroy()
    }

    companion object {
        private const val REQUEST_CAPTURE = 4102
    }
}
