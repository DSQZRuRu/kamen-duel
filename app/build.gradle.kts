plugins { id("com.android.application") }

// Le numero de version vient de GitHub Actions (numero du build).
val build = (System.getenv("BUILD_NUMBER") ?: "1").toInt()

android {
    namespace = "fr.kamen.duel"
    compileSdk { version = release(36) { minorApiLevel = 1 } }
    defaultConfig {
        applicationId = "fr.kamen.duel"
        minSdk = 26
        targetSdk = 36
        versionCode = build
        versionName = "1.$build"
    }
    buildFeatures { buildConfig = true }
    signingConfigs {
        create("release") {
            System.getenv("KEYSTORE_FILE")?.let {
                storeFile = file(it)
                storePassword = System.getenv("KEYSTORE_PASSWORD")
                keyAlias = "kamen"
                keyPassword = System.getenv("KEYSTORE_PASSWORD")
            }
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = false
            if (System.getenv("KEYSTORE_FILE") != null) signingConfig = signingConfigs.getByName("release")
        }
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}
