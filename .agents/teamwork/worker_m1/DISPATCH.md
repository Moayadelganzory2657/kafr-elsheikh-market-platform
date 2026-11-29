## 2026-11-29T19:21:06Z
You are the Worker executing Milestone 1 (PR 1: Mobile Infra & Isolation) for /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform.
Read ORIGINAL_REQUEST.md at /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/.agents/teamwork/ORIGINAL_REQUEST.md.
Read PROJECT.md at /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/PROJECT.md.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_preview_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Scope for Milestone 1 (PR 1: Mobile Infrastructure & Isolation):
1. Create and switch to git branch `feature/mobile-infra` branched from `main`.
2. Install Capacitor core and CLI tools cleanly (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`). Make sure web dependencies remain intact and unaffected.
3. Create `capacitor.config.ts` at repository root configured with:
   - appId: 'com.kafreldsheikh.market'
   - appName: 'منصة كفر الشيخ'
   - webDir: 'dist'
   - server: { androidScheme: 'https' }
4. Update `package.json` to add isolated namespaced scripts without touching existing web scripts:
   - "cap:sync": "cap sync android"
   - "mobile:build": "npm run build && npx cap sync android"
   - "mobile:assemble:debug": "npm run mobile:build && cd android && ./gradlew assembleDebug"
5. Update `.gitignore` to include Android build outputs, gradle caches, keystores, and mobile build outputs (`android/.gradle/`, `android/app/build/`, `android/build/`, `*.apk`, `*.keystore`).
6. Run canonical tests and build to verify zero regression:
   - `npm run test` (must pass 33/33 tests).
   - `npm run build` (must succeed with clean `dist/`).
7. Commit the changes on `feature/mobile-infra` with message:
   `feat(mobile): PR 1 - mobile architecture foundation & capacitor config`
8. Write your completion report to:
   `/home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/.agents/teamwork/worker_m1/handoff.md`
   Document the exact commands executed, outputs, and git status.
   Follow communication guidelines and send a message when done.
