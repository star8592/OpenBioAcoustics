# OpenBioAcoustics Android

Native Android capture prototype. This is a separate Android application project, not a WebView wrapper.

## Current vertical slice

- User explicitly starts capture while the Activity is visible.
- Android microphone foreground service keeps an ongoing capture session visible through a notification.
- PCM mono, 16-bit audio; negotiates 48 kHz, 44.1 kHz, then 16 kHz according to device support is written into 10-second independent chunks.
- Every chunk is encrypted with AES-256-GCM using a non-exportable Android Keystore key.
- The encrypted chunk is finalized through a temporary file and renamed only after the GCM tag is written.
- Audio is stored under app-private internal storage. No network permission or upload path is present.
- User can stop capture from the Activity. Completed chunks remain encrypted.

## Platform policy

Android 12+ restricts starting foreground services from the background. Android 14+ enforces microphone foreground-service type and while-in-use microphone permission checks. This app therefore starts microphone capture only from the visible Activity after runtime permission is granted. It does not auto-start on boot or silently restart microphone capture.

## Build environment

- Android Gradle Plugin 9.4.0
- Gradle 9.6.0
- JDK 17
- compileSdk / targetSdk 36
- minSdk 26

SDK packages must be installed through Google's official SDK Manager after the SDK license terms are reviewed and accepted by the developer. Do not pipe automatic license acceptance in unattended setup.

## Validation still required

- Build and install on both connected Samsung test phones (Android 15/API 35 and Android 16/API 36).
- Test permission denial, permission revocation, microphone contention, incoming calls, lock screen, app switch, screen off, battery saver, storage exhaustion and process death.
- Verify encrypted chunk decryption, GCM tag rejection after tampering, chunk recovery after forced termination and actual audio sample format.
- Test microphone source, device processing, gain, clipping and frequency response per device. `AudioRecord` does not guarantee 48 kHz on every device; actual negotiated rate is stored in each encrypted chunk header.
- No clinical interpretation, diagnostic claim, emergency prediction or treatment recommendation.

## Official platform references

- [AudioRecord API](https://developer.android.com/reference/android/media/AudioRecord): PCM buffer reads, sample-rate and channel constraints.
- [Microphone foreground service type](https://developer.android.com/develop/background-work/services/fgs/service-types#microphone): microphone FGS declaration and runtime prerequisites.
- [Foreground-service background-start restrictions](https://developer.android.com/develop/background-work/services/fgs/restrictions-bg-start): Android 12+ and Android 14+ restrictions; capture must be initiated while the Activity is visible.
- [Android Gradle Plugin compatibility](https://developer.android.com/build/releases/about-agp): pinned AGP/Gradle/JDK compatibility matrix.
- Persistent capture-state heartbeat (5-second interval) lets the Activity distinguish an active session from a stale/interrupted one after recreation.
- A visible notification action lets the user stop recording without reopening the Activity.
- Interrupted `.partial` chunks are retained for forensic/recovery handling and are never represented as authenticated complete recordings.
- `EncryptedChunkReader` authenticates the chunk header and AES-GCM tag before returning PCM bytes. It rejects truncated files and tampering.
- Android instrumentation test writes synthetic PCM through Android Keystore, verifies byte-for-byte round-trip, then corrupts ciphertext and requires authentication failure. This test uses synthetic samples, not patient audio.
## Device-test data safety

`connectedDebugAndroidTest` installs an instrumentation test package and may recreate/clear the target application's sandbox depending on the Android Gradle Plugin/ADB install path. Run destructive instrumentation tests only on disposable emulator snapshots or dedicated test profiles. Never run them on a user's daily-use profile after collecting real audio. Preserve/export test artifacts before any reinstall or instrumentation run. The two initial phone runs used synthetic PCM for cryptographic round-trip/tamper verification; the prior manual capture sandbox was subsequently found empty after the test/install cycle, so those earlier sample files are not available for clinical/audio-quality review.
- On API 29+, the app registers `AudioRecord` recording-configuration callbacks and surfaces `isClientSilenced()` warnings; silence caused by Android capture policy must not be mistaken for usable respiratory audio. See [AudioRecordingConfiguration](https://developer.android.com/reference/android/media/AudioRecordingConfiguration) and [sharing audio input](https://developer.android.com/media/platform/sharing-audio-input).
