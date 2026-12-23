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

    testOptions {
        unitTests.all {
            it.useJUnit()
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    testImplementation("junit:junit:4.13.2")
}
