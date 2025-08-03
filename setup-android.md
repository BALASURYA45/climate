# Android Development Setup Guide

## Prerequisites
You already have Java installed (version 22.0.2) ✅

## Step 1: Install Android Studio
1. Download Android Studio from: https://developer.android.com/studio
2. Install Android Studio with default settings
3. During installation, make sure to install:
   - Android SDK
   - Android SDK Platform-Tools
   - Android Virtual Device (AVD)

## Step 2: Set Environment Variables
After installing Android Studio, you need to set up environment variables:

### Windows PowerShell (Run as Administrator):
```powershell
# Find your Android SDK path (usually in one of these locations):
# C:\Users\%USERNAME%\AppData\Local\Android\Sdk
# C:\Android\Sdk

# Set ANDROID_HOME environment variable
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Users\balas\AppData\Local\Android\Sdk", "User")

# Add Android tools to PATH
$currentPath = [Environment]::GetEnvironmentVariable("PATH", "User")
$androidPath = "C:\Users\balas\AppData\Local\Android\Sdk\platform-tools;C:\Users\balas\AppData\Local\Android\Sdk\tools;C:\Users\balas\AppData\Local\Android\Sdk\tools\bin"
[Environment]::SetEnvironmentVariable("PATH", "$currentPath;$androidPath", "User")
```

## Step 3: Verify Installation
Close and reopen PowerShell, then run:
```powershell
$env:ANDROID_HOME
adb version
```

## Step 4: Build APK
Once Android SDK is set up, run:
```powershell
cd "c:\Users\balas\Desktop\Begin\weather"
npx cap build android
```

The APK will be generated in:
`android\app\build\outputs\bundle\release\app-release.aab`

## Alternative: Quick APK Build (if you have Android SDK)
```powershell
cd "c:\Users\balas\Desktop\Begin\weather\android"
.\gradlew assembleRelease
```

The APK will be in:
`android\app\build\outputs\apk\release\app-release-unsigned.apk`