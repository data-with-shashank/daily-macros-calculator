# AI Personal Trainer — Personalized Workout Planner & Fitness Coach (PWA v3)

Live: https://data-with-shashank.github.io/personalized-workout-planner/
(Evolved from the Daily Macros Calculator — macros are now the 🥗 module; cardio + a 32-activity Outdoor & Sports library: walking, outdoor cycling, mountain biking, trekking/hiking, trail running, rucking, swimming, kayaking, SUP, surfing, climbing, bouldering, tennis, pickleball, badminton, table tennis, basketball, soccer, volleyball, beach volleyball, cricket, golf, disc golf, skating, skiing, snowboarding, martial arts, boxing, dance, jump rope and stair climbing inside the trainer. Same repo, same URL.)

## What it does
- **Assessment:** age, sex, height, weight, goal (fat loss / hypertrophy / strength / recomp / general / endurance / flexibility / health), experience, environment (home, gym, cardio, yoga, bodyweight, functional, combination), 2–7 days/week, session duration, split preference, core preference, cardio preference, intensity, limitations, avoid/preferred exercises.
- **Equipment:** optional multi-select (33 items, gym + home). Skip it and you get a bodyweight plan — equipment is never assumed.
- **Deterministic programming engine** (not LLM-generated routines): structured exercise database → split templates (Full Body, PPL, Upper/Lower, muscle-group, yoga, cardio) → equipment/limitation/difficulty filtering → validation (push/pull balance, volume, duplication, compatibility).
- **Exercise library:** 148 exercises (strength, core, cardio, yoga & mobility, incl. a full bodyweight set), searchable/filterable, favourites, custom exercises. Every exercise: primary/secondary muscles, pattern, equipment, difficulty, contraindications, begin → movement → end visual, breathing, cues, common mistakes, safety.
- **Pick & choose:** replace (same muscle/pattern, equipment-filtered), add, remove (with coverage impact warning), reorder (drag or ↑↓), edit sets/reps/rest — only the touched exercise changes.
- **Muscle coverage analyzer:** front/back body map + weekly direct/indirect sets, frequency, under/over-volume flags, click-a-muscle drill-down.
- **Workout player:** start/pause/resume/finish, per-set weight/reps/RPE logging, rest timer, next-exercise preview, pain guidance.
- **Steps & outdoor tracking:** daily steps vs macro step target with 7-day chart, outdoor/sports activity log (duration, distance, intensity, estimated calories), and optional GPS session recorder (summary only, no route stored). Web apps cannot read phone pedometers/Apple/Google Health directly, so steps are a quick manual entry.
- **Progressive overload:** last-performance recall, double-progression advice, PR detection, volume + strength charts, consistency.
- **Adaptive scheduling:** missed workout → move to recovery-safe rest day / shift week / skip cleanly. Never double up.
- **AI coach (on-device, rule-based):** answers from your actual plan, coverage, equipment and history — volume, shortening sessions, missed workouts, core, home↔gym, progression, cardio, nutrition, pain.
- **Macros integration:** Fat Loss (CW×24, GW×1.9), Maintenance (CW×31, GW×1.6), Muscle Gain (CW×34, GW×2.0) with steps/fiber/carbs-remainder, safety floors, fueling guidance. Never overwrites training targets.
- **Persistence:** profile, equipment, plan, replacements, favourites, custom exercises, multiple saved programs, history, PRs, schedule adjustments — all in localStorage on-device. Export JSON, print/PDF plan.
- **PWA:** manifest, service worker (`daily-macros-v3` cache), offline, installable iOS/Android, light/dark.

## Files
`index.html` · `styles.css` · `app.js` (engine + UI + coach + tests) · `exercises.js` (148-exercise DB) · `manifest.json` · `service-worker.js` · `icons/`

## Automated acceptance tests (run on every load, results at page bottom + console)
T1 beginner home 3d bodyweight · T2 intermediate gym 5d hypertrophy · T3 replace chest press→push-ups isolated · T4 removal recalculates coverage · T5 equipment change flags incompatibility · T6 missed-workout rest-day option · T7 double progression · T8 visual trainer begin/end · T9 home↔gym switch · T10 persistence round-trip · + 3-mode macros references. **11/11 PASS** at release.

## Update the live site (GitHub Pages)
Repo → Add file → Upload files → drag in `index.html`, `styles.css`, `app.js`, `exercises.js` (new file), `manifest.json`, `service-worker.js`, `README.md` → commit (e.g. `AI Personal Trainer v3`) → wait ~1 min → close/reopen the app once to pick up the v3 cache.

## Safety
General fitness education only, not medical advice. Stop movements causing sharp pain. Under-18 / pregnant / medical conditions: clinician clearance first. Warm up and cool down every session.
