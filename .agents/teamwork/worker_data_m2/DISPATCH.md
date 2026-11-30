## 2026-11-30T03:21:19Z
You are a Worker subagent (worker_data_m2) assigned to execute Milestone 2: Granular Commercial & Geographic Data Expansion & Storage Decoupling for Kafr El-Sheikh Market Platform.

Working directory: /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform
Your state folder: /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/.agents/teamwork/worker_data_m2
Project scope: /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/PROJECT.md
Master Plan blueprint: /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/docs/MASTER_STRATEGIC_PLAN.md
Original Request path: /home/antigravity/Moayadelganzory2657/kafr-elsheikh-market-platform/.agents/teamwork/ORIGINAL_REQUEST.md

Crucial Challenger Hardening Directives to strictly obey:
1. Distinguish rural marakez (`rural_markaz`: Desouk, Sidi Salem, Qallin, Biyala, El-Hamool, El-Riyad, Foh, Motobas, Baltim, Kafr El-Sheikh Markaz) from urban/police departments (`urban_district`: Dept 1, Dept 2, Sidi Ghazi, Burg El-Burullus) so referential integrity is 100% sound.
2. Two-tier data storage architecture:
   - Generate `public/data/gazetteer_6tier.json`: Canonical complete geographic gazetteer with all 14 marakez, 13 cities, 48 local units, 254 mother villages/shyakhat, 2,150+ ezbas/hamlets/kafrs, and major commercial street corridors.
   - Generate `public/data/summary_stats.json`: Province-wide economic summary, sector distribution, markaz breakdown, and KPI totals.
   - Generate partitioned markaz files in `public/data/markaz/{markaz_slug}.json` containing the expanded, verified commercial entities with verification proofs, phone numbers, GPS coordinates, ITDA registry numbers, and confidence scores.
   - Generate `public/data/directory_index.json`: A compact, lightweight search payload (<100 bytes per record) containing `{ id, name, category, markaz, locality, phone, lat, lng, confidence }` for instant, non-blocking filtering on mobile.
3. Coordinate bounds: Ensure latitude bounds are set to `30.900 <= lat <= 31.650` and longitude `30.300 <= lng <= 31.450` so southern villages in Qallin and Markaz Kafr El-Sheikh are properly included.
4. Validation & Quality:
   - Provide clean TypeScript/Python data processing pipelines/scripts to ingest, validate, geocode, and partition data without corrupting existing tests.
   - Ensure all existing 33 Vitest tests continue to pass (`npm test`).
   - Run `npm run build` to verify clean build.
