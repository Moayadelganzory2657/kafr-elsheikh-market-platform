# Project: Kafr El-Sheikh Market Intelligence & Investment Platform (منصة كفر الشيخ للفرص الاستثمارية والأسواق)

## Architecture
- **Framework & Runtime**: React 19, TypeScript 5, Vite build system.
- **Styling & Design System**: Tailwind CSS v3/v4 with RTL (`dir="rtl"`, Cairo / IBM Plex Sans Arabic typography), dark slate `#0B0F17`/`#111827` background, emerald green `#10B981` (primary investment accent), amber `#F59E0B` (services/opportunities), cyan `#06B6D4` (logistics/water), and purple `#8B5CF6` (industry).
- **Icons**: Lucide React.
- **Charts & Data Visualization**: Recharts (bar, area, line, pie/donut charts for feasibility & growth).
- **Geographic Mapping**: Leaflet & React-Leaflet with custom styled vector tiles and coordinates for 14 centers of Kafr El-Sheikh.
- **Data Layer**: 
  - Real dataset from `platform_v6/platform_data_v6.json` (3,661 documented businesses, 14 centers, 32 activity catalog items, 20 economic sectors).
  - Enriched data models for Investment Opportunities, Center Benchmarks, and Feasibility Formulas.

## Feature Inventory
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Modern Tooling & Design System | Vite, React, TypeScript, Tailwind CSS, RTL layout, Cairo typography, color palette, navigation header, footer, mobile drawer | M1 | Survey |
| 2 | Executive Landing & Cover (KFS-cover & KFS-index) | Hero presentation, key governorate KPIs (2,340 facilities, 92% coverage, 248 opportunities), sector breakdown donut, quick access tiles | M2 | Visual Spec 1 |
| 3 | Interactive GIS Market Map (KFS-map) | Interactive center map with 14 markaz boundaries, sector color-coded pins, layer toggles, center info cards, facility search | M3 | Visual Spec 2 |
| 4 | Commercial & Industrial Directory (KFS-directory) | 3,661 businesses search & multi-facet filtering (Sector, Markaz, Activity, Verified status), pagination, detailed business modal | M4 | Visual Spec 1 |
| 5 | Feasibility & ROI Simulator (KFS-simulator) | Interactive investment financial calculator (Capex, OpEx, 5-year profit, ROI, NPV @ 10%, IRR, payback period, dynamic charts, PDF/print memo export) | M5 | Visual Spec 2 |
| 6 | Cross-Center Market Comparison (KFS-compare) | Multi-center benchmark matrix (كفر الشيخ، دسوق، بيلا، فوه، سيدي سالم، etc.) comparing facilities, occupancy, average ROI, growth rates, spider/bar charts | M6 | Visual Spec 2 |
| 7 | Investment Opportunities Catalog (KFS-opportunities) | 248 curated opportunities catalog, feasibility matrix, priority tags (high/medium yield), detailed opportunity modal, direct investment inquiry workflow | M7 | Visual Spec 2 |
| 8 | Mobile-Optimized Executive Experience (KFS-mobile) & Responsive Polish | Bottom navigation bar, touch-friendly sheets, adaptive views, offline data caching, fast mobile performance | M8 | Visual Spec 1 |
| 9 | Dual-Track Full E2E Integration & Verification | All automated tests passing (Tiers 1-4), adversarial stress testing, zero console errors, 100% build green | M9 | E2E Track |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M1 | Scaffolding & Design System | Project structure, package.json, Tailwind config, RTL setup, Layout components, header, footer, tabs | none | DONE |
| M2 | Executive Cover & Landing Page | Landing page, hero, governorate stats, sector breakdown, news/updates | M1 | DONE |
| M3 | Interactive GIS Market Map | Leaflet map, center boundaries, facility markers, sector filtering, marker clustering & popup details | M1 | DONE |
| M4 | Comprehensive Business Directory | Directory table/cards, search, filter sidebar, pagination, business dossier modal with real data | M1 | DONE |
| M5 | Investment Feasibility Simulator | Capex/OpEx calculator, NPV/IRR/ROI formulas, 5-yr projection chart, sensitivity analysis, export memo | M1 | DONE |
| M6 | Cross-Center Benchmark Comparison | Compare tool, center selection, metrics table, radar/bar comparison charts | M1 | DONE |
| M7 | Investment Opportunities Catalog | Opportunities grid, filters, feasibility rating tags, opportunity details modal, inquiry modal | M1 | DONE |
| M8 | Mobile Navigation & Responsive Polish | Bottom bar, mobile touch targets, responsive drawer, dark/light contrast check | M2, M3, M4, M5, M6, M7 | DONE |
| M9 | Final E2E Suite & Hardening | Full suite verification, build test, adversarial edge case coverage | M1-M8 | DONE |

## Interface Contracts
- **Data Models**:
  - `Facility`: `{ id: string, name: string, sector: string, markaz: string, locality: string, phone: string, address: string, verified: boolean, lat?: number, lng?: number, rating?: number }`
  - `Opportunity`: `{ id: string, title: string, sector: string, markaz: string, capex: number, roi: number, paybackYears: number, feasibility: 'high' | 'medium', description: string, tags: string[] }`
  - `CenterMetric`: `{ markaz: string, facilitiesCount: number, occupancyRate: number, avgRoi: number, topSectors: string[], population: number }`
  - `SimulationParams`: `{ sector: string, markaz: string, landArea: number, capex: number, debtRatio: number, opexGrowth: number, annualRevenue: number, initialOpex: number }`
  - `SimulationResult`: `{ netProfit5y: number, roi: number, netMargin: number, paybackYears: number, npv: number, irr: number, yearlyCashflow: { year: number, revenue: number, opex: number, net: number }[], viable: boolean }`

## Code Layout
- `src/`
  - `components/`
    - `layout/` (Header, Footer, MobileNav, Layout)
    - `common/` (Card, Badge, Button, Modal, Tabs)
    - `charts/` (DonutChart, CashflowChart, CompareRadarChart)
    - `map/` (GovernorateMap, MapControls, CenterPopup)
  - `pages/` (CoverPage, OverviewPage, MapPage, DirectoryPage, SimulatorPage, ComparePage, OpportunitiesPage)
  - `data/` (platformData.ts, opportunitiesData.ts, centersData.ts)
  - `utils/` (financialFormulas.ts, mapCoordinates.ts, formatters.ts)
  - `types/` (index.ts)
