# Project Specification: Kafr El-Sheikh Market Platform (Ultra-Granular & Executive Elevation)

## 1. Executive Summary
This document serves as the master blueprint and single-source-of-truth for the comprehensive enhancement of the Kafr El-Sheikh Market Platform, addressing the user's dual mandate:
1. **Extreme Granular & Evidence-Backed Data Expansion**: Multi-tiered geographic census covering all 14 administrative centers, 13 cities, 254+ villages, 2,150+ ezbas/hamlets, and major commercial streets, verified with concrete proofs (ITDA commercial registrations, GPS coordinates, verified phone numbers, and operational records).
2. **Massive Visual & Graphical Elevation (Bloomberg/McKinsey/Apple Tier)**: True hardware-accelerated 3D vector GIS mapping with GeoJSON boundaries and dynamic clustering, dual luxury themes (Obsidian Bloomberg dark & Alabaster McKinsey light), fluid Framer Motion micro-interactions, high-density financial analytics, spider charts, treemaps, and executive presentation polish.

---

## 2. Architecture & System Design

### 2.1 Geographic Hierarchy (6-Tier)
```
Level 1: Governorate (محافظة كفر الشيخ)
 └── Level 2: Markaz / Department (14 مراكز وأقسام إدارية)
      └── Level 3: City / Local Unit (13 مدينة + 48 وحدة محلية قروية)
           └── Level 4: Village / Shyakha (~254 قرية وشياخة معتمدة)
                └── Level 5: Ezba / Hamlet / Kafr (~2,150 عزبة وتابع ونجع)
                     └── Level 6: Street / Commercial Axis (الشوارع الرئيسية والفرعية)
```

### 2.2 Commercial Entity Data Schema
Every enterprise record follows the expanded verification model:
- `id`: Deterministic hash / slug identifier.
- `tradeName`: Official trade name in Arabic.
- `category`: Sector classification (mapped to 20 normalized sectors).
- `location`: Structured 6-tier location object + verified GPS coordinates (`lat`, `lng`, source).
- `phones`: Array of validated Egyptian mobile/landline numbers.
- `proofs`: Multi-proof verification array (`commercial_registry`, `tax_card`, `gps_survey`, `google_place`, `social_proof`).
- `confidenceTier`: `Institutional` (official registry + GPS), `High` (phone + address verified), `Medium` (social/directory), `Preliminary`.

### 2.3 Data Storage & Performance Decoupling
- Raw canonical store: SQLite / JSON database with complete province-wide records.
- Client-side runtime: High-speed summary statistics (`summary_stats.json`), partitioned markaz chunks for lazy fetching, and Web Worker indexing for zero-latency instant search across tens of thousands of records.
- Mobile WebView optimization: Preserves Capacitor APK footprint (<8MB) and prevents memory exhaustion.

### 2.4 Visual & UI/UX Elevation Stack
- **Mapping Engine**: Real GIS vector tiles with real GeoJSON administrative boundaries for Kafr El-Sheikh, 3D building extrusions, choropleth economic activity shading, and marker clustering.
- **Design Tokens & Themes**:
  - *Obsidian Bloomberg (Dark)*: `#030712` / `#071029` deep canvas, specular glass cards, emerald/gold/cyan high-contrast indicators, tabular monospace financial numbers.
  - *Alabaster McKinsey (Light)*: Crisp alabaster porcelain canvas (`#f8fafc`), deep navy typography, sapphire and emerald executive accents.
- **Micro-Interactions**: Framer Motion animated number tickers, kinetic card transitions, pulsing opportunity radar markers, and magnetic controls.
- **Visual Analytics**: Interactive 6-axis Radar charts, sparklines embedded in KPI cards, sector treemaps, and supply-chain flow diagrams.

---

## 3. Feature Inventory

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Comprehensive Master Plan Artifact | Multi-phase roadmap, data harvesting methodology, schema, visual redesign systems, and component architecture | M1 | Request §3 |
| 2 | 6-Tier Geographic Gazetteer | Exhaustive catalog of 14 markaz, 13 cities, 254 villages, 2,150+ ezbas and commercial streets | M2 | Request §1 |
| 3 | Granular Commercial Database Expansion | Scaled verified commercial directory with multi-proof records (ITDA, phones, coordinates, addresses) | M2 | Request §1 |
| 4 | Data Decoupling & Search Indexing | Efficient chunking, IndexedDB/SQLite storage, and Web Worker instant search engine | M2 | Survey Infra |
| 5 | Real GIS & 3D Geospatial Engine | Vector tile mapping with GeoJSON boundaries, 3D camera controls, choropleths, and marker clustering | M3 | Request §2 |
| 6 | Luxury Executive Theme System | Obsidian Bloomberg dark & Alabaster McKinsey light modes with glassmorphism 2.0 and tabular typography | M3 | Request §2 |
| 7 | Kinetic Animations & Micro-Interactions | Framer Motion layout transitions, roll-up counter tickers, and tactile interactive elements | M3 | Request §2 |
| 8 | High-Density Financial & Visual Charts | Interactive Radar charts, sparklines on KPI cards, sector treemaps, and supply-chain flow diagrams | M3 | Request §2 |
| 9 | Multi-Tier Verification & Build Assurance | Vitest unit/integration suite, schema validator, performance benchmarks, and production build check | M4 | Quality Gate |

---

## 4. Milestones

| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | Master Plan & System Blueprints | Detailed master execution plan artifact, architecture documentation, data harvesting pipelines, and visual design specs | None | DONE |
| 2 | Granular Data Expansion & Storage | Canonical 6-tier gazetteer, expanded commercial records with verification proofs, and decoupled data architecture | M1 | DONE |
| 3 | Luxury Visual & Geospatial Elevation | 3D GIS vector map with GeoJSON, dual Bloomberg/McKinsey themes, Framer Motion animations, and advanced charts | M1, M2 | DONE |
| 4 | Verification, E2E Testing & Final Gate | Full test suite execution, schema validation, build verification, and forensic audit | M2, M3 | DONE |

---

## 5. Interface Contracts & File Ownership

### 5.1 Code Layout
- `src/data/`: Static schema definitions, summary models, and lightweight indexes.
- `public/data/`: Decoupled JSON data chunks (gazetteer, markaz partitions, geojson boundaries).
- `src/components/common/`: Executive UI component primitives (`UIComponents.tsx`, `ThemeToggle.tsx`, `CommandPalette.tsx`).
- `src/components/map/`: 3D GIS vector map component with clustering and GeoJSON overlays (`GISMap.tsx`).
- `src/components/charts/`: Advanced visual analytics components (Radar, Sparkline, Treemap).
- `src/pages/`: Upgraded executive views (`OverviewPage.tsx`, `DirectoryPage.tsx`, `MapPage.tsx`, `ComparePage.tsx`, etc.).
- `docs/` or `.agents/teamwork/`: Master plan artifact and architectural reports.

### 5.2 Verification Pass Criteria
1. Production build (`npm run build`) completes with zero errors and TypeScript strictly compliant.
2. All unit and integration tests (`npm test`) pass 100%.
3. Data integrity verified: 0 orphan records, coordinates bounded within Kafr El-Sheikh [31.0-31.7 N, 30.3-31.4 E].
4. Independent verifiers (Reviewers, Challengers, and Forensic Auditor) deliver unconditional APPROVE / CLEAN verdicts.
