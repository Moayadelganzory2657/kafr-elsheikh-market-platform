## 2026-11-29T19:33:03Z
You are the Worker executing Milestone 2 (PR 2: Android Native Packaging) for /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform.
Read ORIGINAL_REQUEST.md at /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/.agents/teamwork/ORIGINAL_REQUEST.md.
Read PROJECT.md at /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/PROJECT.md.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_preview_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Scope for Milestone 2 (PR 2: Android Native Packaging):
1. Create and switch to git branch `feature/android-config` branched from `feature/mobile-infra`.
2. First, build the web assets so `dist/` is fresh: `npm run build`.
3. Add the Android native platform using Capacitor: `npx cap add android`.
4. Configure `android/app/build.gradle`:
   - namespace: "com.kafreldsheikh.market"
   - compileSdkVersion: 34 (or 35 matching installed SDK)
   - targetSdkVersion: 34
   - minSdkVersion: 24
   - versionCode: 1
   - versionName: "1.0.0"
5. Configure `android/app/src/main/AndroidManifest.xml`:
   - Application label: "منصة كفر الشيخ للفرص الاستثمارية والأسواق"
   - Permissions:
     `<uses-permission android:name="android.permission.INTERNET" />`
     `<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />`
   - RTL support: `android:supportsRtl="true"`
   - Hardware acceleration: `android:hardwareAccelerated="true"`
6. Sync the assets to Android: `npx cap sync android`.
7. Verify Android build by assembling the debug APK:
   Run `cd android && ./gradlew assembleDebug` (ensure ANDROID_HOME=/opt/android-sdk is exported).
   Confirm `android/app/build/outputs/apk/debug/app-debug.apk` is generated and valid.
8. Verify web test suite: `npm run test` (must pass 33/33 tests).
9. Verify `.gitignore` prevents generated build caches (`android/app/build`, `android/.gradle`, etc.) from being tracked.
10. Commit the native project files on `feature/android-config` with message:
    `feat(mobile): PR 2 - android native packaging & gradle configuration`
11. Write your completion report to:
    `/home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/.agents/teamwork/worker_m2/handoff.md`
    Document the exact commands, generated APK path and size, test results, and git status.
    Send message when done.
