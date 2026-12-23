plugins {
    id("com.android.application")
}
android {
    namespace = "org.openbioacoustics.mobile"
    compileSdk = 36
    defaultConfig {
        applicationId = "org.openbioacoustics.mobile"
        minSdk = 26
        targetSdk = 36
        versionCode = 1
        versionName = "0.1.0"
    }
    testOptions {\n        unitTests.all { it.useJUnit()     dependencies {\n        testImplementation("junit:junit:4.13.2")\n    }\n}\n    }\n    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
