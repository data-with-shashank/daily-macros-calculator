# Daily Macros Calculator — PWA (Fat Loss / Maintenance / Muscle Gain)

Live: https://data-with-shashank.github.io/daily-macros-calculator/

A professional, mobile-first Progressive Web App. One codebase = website + installable phone app. No backend, no data leaves the device.

## Files
- `index.html` — app structure + goal-mode selector
- `styles.css` — light/dark, mobile-first design
- `app.js` — modular calculation engine (`MODES` registry), per-mode validation & guardrails, donut chart, localStorage history, automated reference tests for all 3 modes
- `manifest.json` + `service-worker.js` (cache `daily-macros-v2`) + `icons/` — PWA / offline support

## Formulas by mode
Shared: Fiber = (Calories/1000)×14 • Carbs = (Calories − Protein×4 − Fat×9)÷4 • Calorie floor 1,200 women / 1,500 men. CW = current weight (kg), GW = goal weight (kg).

| Mode | Steps | Calories | Protein | Fat |
|---|---|---|---|---|
| Fat Loss | CW×150 | CW×24 | GW×1.9 | CW×0.7 |
| Maintenance | CW×125 | CW×31 | GW×1.6 | CW×0.8 |
| Muscle Gain | CW×100 | CW×34 | GW×2.0 | CW×0.9 |

Reference cases (all run automatically on page load — check the badge + console):
- Fat Loss CW 80 / GW 68 → 12,000 steps, 1,920 kcal, 129g protein, 56g fat, 26.9g fiber, 225g carbs
- Maintenance CW 80 / GW 80 → 10,000 steps, 2,480 kcal, 128g protein, 64g fat, 34.7g fiber, 348g carbs
- Muscle Gain CW 80 / GW 85 → 8,000 steps, 2,720 kcal, 170g protein, 72g fat, 38.1g fiber, 348g carbs

Guardrails: Fat Loss requires GW ≤ CW; Muscle Gain requires GW ≥ CW; Maintenance warns if GW differs from CW by >2 kg; goal-BMI warnings (<18.5 all modes, 25+/30+ in Muscle Gain). Switching modes auto-adjusts GW to a valid value for that mode.

## Update the live site (GitHub Pages)
1. Repo → **Add file → Upload files** → drag in the changed files (`index.html`, `styles.css`, `app.js`, `manifest.json`, `service-worker.js`, `README.md`). Same names overwrite the old versions; the `icons` folder doesn't need re-uploading.
2. Commit message e.g. `Add Maintenance and Muscle Gain modes` → **Commit changes**.
3. Wait ~1 minute. The service-worker cache bump (v1 → v2) makes installed PWAs fetch the new version on next open; if you still see the old version, close and reopen the app, or hard-refresh (Ctrl/Cmd+Shift+R).

## Deploy free — GitHub Pages (first time)
1. Create a public GitHub repo, upload all files in this folder (keep the folder structure, `index.html` at root).
2. Repo → Settings → Pages → Source: Deploy from branch → `main` / `/ (root)` → Save.
3. Your site is live at `https://<username>.github.io/<repo>/` in ~1 minute.

## Install on phone
- **Android (Chrome):** Open the live URL → menu ⋮ → “Install app” / “Add to Home screen”.
- **iPhone (Safari):** Open the live URL → Share ⤴ → “Add to Home Screen”.
- Once installed it opens full-screen and works offline.

## Local test
Run any static server in this folder, e.g. `npx serve .` or `python3 -m http.server 8000`, then open http://localhost:8000
Note: opening `index.html` via `file://` works for calculations but service workers require http/https.
