# Test Report

Run date: 2026-12-13

## Executed Checks

| Check | Result | Evidence |
|---|---|---|
| `npm --prefix server test` | PASS | 19 tests passed, 0 failed. Covers calculator formulas, API route registration, deterministic disease matching, recommendation weights, and CSV/API market import normalization. |
| `npm --prefix server run validate:data` | PASS | 0 validation errors. One warning excludes 15 illustrative irrigation rows from available coverage. Bundled data counts are listed below. |
| `npm --prefix client run build` | PASS | Vite production build completed. Vite emitted a bundle-size advisory: the minified JS chunk is about 894 kB, above its 500 kB advisory threshold. |
| Playwright mobile smoke check (`http://localhost:5174/crops`, 375 × 812) | PARTIAL PASS | Crop route rendered; search panel opened; Gujarati switched instantly; no horizontal overflow; footer links and perennial option were present. Crop data could not load because the API returned 500 with MongoDB stopped. |
| `node --check server/controllers/infoController.js` | PASS | Controller syntax check completed without errors. |

## Bundled Dataset Counts

These are source-file counts reported by `validate:data`, not MongoDB collection counts.

| Dataset | Count |
|---|---:|
| Sources | 14 |
| Agro-climatic zones | 8 |
| Districts | 33 |
| Crops | 43 |
| Diseases and pests | 33 |
| Soils | 10 |
| Nutrients | 12 |
| Fertilizers | 15 |
| Non-demo irrigation guides | 0 |
| Farming tips | 6 |
| Calendar months | 12 |
| Government schemes | 10 |
| Knowledge articles | 15 |

## Not Verified in This Environment

- MongoDB was stopped and this session lacked permission to start its Windows service. No database seed was run, no MongoDB records were counted, and no successful database-backed API request was executed.
- The configured port 5000 was occupied by an unrelated `pathline` Node server returning 404 for this application's endpoints. Krushi Mitra's default backend port and Vite proxy were moved to 5001; both active Vite ports then returned proxy 500 errors because no backend could bind while MongoDB remained unavailable.
- No full route-by-route, tablet, desktop, image, or end-to-end test was run. The client package does not define a `test:e2e` script.
- Market import parsing is unit-tested, but no real official CSV/JSON dataset was available or imported. No data.gov.in API request was made.
- Page navigation, image availability, and Gujarati language switching were not browser-tested.
- The 33 disease/pest and 15 article counts are below requested coverage targets of 80 and 50. Fifteen bundled irrigation examples are explicitly illustrative and excluded, leaving 0 usable crop-specific irrigation guides against the 30-guide target. Counts are not evidence of publication-level accuracy.
- Record-level source references are now marked `needs_verification` because the stored citations identify official portals rather than exact publications.

## Notes

The market chart is now hidden unless records span at least two reporting months. The market API excludes records marked as demo, reports latest reporting/import dates, and returns an explicit empty-data status. Recommendation scoring now uses the requested 25/25/20/15/10/5 weights, normalizing over the applicable criteria.
