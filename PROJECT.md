# Project: Kafr El-Sheikh Market Platform - Android APK & Multi-PR Isolation

## Architecture
- **Web Platform**: Standalone Vite 6.2.1 + React 19.0.0 + TypeScript 5.8.2 Single Page Application.
- **Rendering**: 100% Client-side SPA with in-memory state routing (`src/App.tsx`) and embedded static data (`src/data/platformData.ts`).
- **Mobile Packaging Subsystem**: Capacitor Android wrapper hosted in isolated directory `android/`.
  - Points to `webDir: 'dist'`.
  - Android native code, Gradle wrapper, AndroidManifest, build flavors, and APK build targets (`assembleDebug` / `assembleRelease`) completely isolated in `android/`.
  - Namespaced package scripts (`mobile:*` and `cap:*`) preventing any conflict with web commands.
- **Continuous Integration & Delivery**:
  - Gating CI (`.github/workflows/web-ci.yml`) ensuring web build and 33 Vitest tests never regress.
  - APK Build CI (`.github/workflows/android-build.yml`) assembling APK automatically on demand and upon tag releases.

## Feature Inventory
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Baseline Health Verification | Ensure all 33 Vitest tests and Vite production build pass without regression | M0 | Survey |
| 2 | Mobile Architecture Foundation | Install Capacitor core/cli/android, create `capacitor.config.ts`, add isolated scripts, update `.gitignore` | M1 (PR 1) | User Request / Explorer 1 & 2 |
| 3 | Android Native Project & Config | Initialize `android/` project, configure Gradle 8.8, targetSdk 34, AndroidManifest, RTL, app icons, splash screen | M2 (PR 2) | User Request / Explorer 2 & 3 |
| 4 | Mobile Native Bridge & Resilience | Implement `src/utils/mobileBridge.ts` with native platform guards, status bar styling, back-button handling, and offline resilience | M3 (PR 3) | Explorer 3 |
| 5 | CI/CD GitHub Actions & Release Automation | Create `web-ci.yml` gating PRs and `android-build.yml` assembling APK artifacts and GitHub release assets | M4 (PR 4) | Explorer 2 & 3 |
| 6 | E2E APK Build & Verification | Compile debug APK locally via `./gradlew assembleDebug`, verify package integrity and zero web regression | M5 | Integrity & E2E Validation |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M0 | Baseline Verification | Verify clean web build and Vitest test suite | none | DONE |
| M1 | PR 1: Mobile Infra & Isolation | `feature/mobile-infra`: Capacitor config, isolated scripts, `.gitignore` updates | M0 | DONE |
| M2 | PR 2: Android Native Packaging | `feature/android-config`: `android/` project scaffold, Gradle, manifest, RTL, icons | M1 | DONE |
| M3 | PR 3: Mobile Bridge & Offline Support | `feature/mobile-features`: Safe native bridge, back-button, status bar, offline styling | M2 | IN_PROGRESS |
| M4 | PR 4: CI/CD Workflows | `feature/mobile-ci-cd`: GitHub Actions for Web CI and automated APK compilation | M3 | PLANNED |
| M5 | E2E Build & Final Audit | End-to-end APK assembly verification, zero-regression checks, forensic audit | M4 | PLANNED |

## Interface Contracts
### Web SPA ↔ Mobile Wrapper
- **Build Output**: Web build outputs static assets to `dist/` (`index.html`, `dist/assets/*`).
- **Capacitor Configuration**: `capacitor.config.ts` consumes `dist/` and runs local HTTP/HTTPS server scheme (`https://localhost`).
- **Native Bridge**: `src/utils/mobileBridge.ts` checks `Capacitor.isNativePlatform()`.
  - In web browser: evaluates to `false`, no-ops smoothly without errors.
  - In Android APK: evaluates to `true`, binds hardware back-button and sets status bar style.

## Code Layout
- Existing web source code: `src/`, `public/`, `index.html`, `vite.config.ts`, `tests/`
- Mobile isolated native code: `android/`
- Mobile configuration: `capacitor.config.ts`
- Mobile scripts: `package.json` (`"mobile:*"` and `"cap:*"`)
- Workflows: `.github/workflows/web-ci.yml`, `.github/workflows/android-build.yml`
