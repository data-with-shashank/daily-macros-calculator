# Daily Macros Calculator — Fat Loss PWA

A professional, mobile-first Progressive Web App. One codebase = website + installable phone app. No backend, no data leaves the device.

## Files
- `index.html` — app structure
- `styles.css` — light/dark, mobile-first design
- `app.js` — modular calculation engine (`MODES` registry — add Maintenance / Muscle Gain there), validation, donut chart, localStorage history, automated reference test
- `manifest.json` + `service-worker.js` + `icons/` — PWA / offline support

## Formulas (Fat Loss)
Steps = CW×150 • Calories = CW×24 (floor 1,200 women / 1,500 men) • Protein = GW×1.9 • Fat = CW×0.7 • Fiber = (Calories/1000)×14 • Carbs = (Calories − Protein×4 − Fat×9)÷4

Reference case CW 80 / GW 68 → 12,000 steps, 1,920 kcal, 129g protein, 56g fat, 26.9g fiber, 225g carbs. This test runs automatically on page load — check the badge on the results card and the browser console (`Reference test PASS ✅`).

## Deploy free — GitHub Pages
1. Create a GitHub repo, upload all files in this folder (keep the folder structure).
2. Repo → Settings → Pages → Source: Deploy from branch → `main` / `/ (root)` → Save.
3. Your site is live at `https://<username>.github.io/<repo>/` in ~1 minute.

## Deploy free — Netlify (drag & drop, fastest)
1. Go to https://app.netlify.com/drop
2. Drag this entire folder onto the page. You get a live HTTPS URL instantly.
3. (Optional) Site settings → Change site name for a cleaner URL.

> HTTPS is required for PWA install + service worker — both GitHub Pages and Netlify provide it free.

## Install on phone
- **Android (Chrome):** Open the live URL → menu ⋮ → “Install app” / “Add to Home screen”.
- **iPhone (Safari):** Open the live URL → Share ⤴ → “Add to Home Screen”.
- Once installed it opens full-screen and works offline.

## Local test
Run any static server in this folder, e.g. `npx serve .` or `python3 -m http.server 8000`, then open http://localhost:8000
Note: opening `index.html` via `file://` works for calculations but service workers require http/https.
