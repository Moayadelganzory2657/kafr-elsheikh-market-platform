# E2E Test Infra: Kafr El-Sheikh Market Platform

## Test Philosophy
- Requirement-driven, opaque-box testing exercising all user-facing tools and components.
- Complete coverage across Arabic RTL usability, data integrity, calculations, map rendering, filtering, and responsive behavior.

## Feature Inventory & Test Coverage
| # | Feature | Source | Tier 1 (Happy Path) | Tier 2 (Boundary & Corner) | Tier 3 (Cross-Feature) | Tier 4 (Workload Scenarios) |
|---|---------|--------|:-------------------:|:--------------------------:|:----------------------:|:---------------------------:|
| 1 | Navigation & Layout | ORIGINAL_REQUEST | 5 | 5 | ✓ | ✓ |
| 2 | Executive Landing / Cover | KFS-cover & KFS-index | 5 | 5 | ✓ | ✓ |
| 3 | GIS Market Map | KFS-map | 5 | 5 | ✓ | ✓ |
| 4 | Directory & Filtering | KFS-directory | 5 | 5 | ✓ | ✓ |
| 5 | Feasibility Simulator | KFS-simulator | 5 | 5 | ✓ | ✓ |
| 6 | Cross-Center Comparison | KFS-compare | 5 | 5 | ✓ | ✓ |
| 7 | Investment Opportunities | KFS-opportunities | 5 | 5 | ✓ | ✓ |
| 8 | Mobile Experience | KFS-mobile | 5 | 5 | ✓ | ✓ |

## Test Architecture
- **Runner**: Vitest + Playwright / Testing Library.
- **Build verification**: `npm run build` / `vite build` exiting with 0, no TypeScript compilation errors, zero lint errors.
- **Coverage target**: 100% features verified.
