// Daily Macros Calculator — Modular engine: Fat Loss / Maintenance / Muscle Gain
// Each mode defines its own multipliers. Fiber & carbs logic is shared:
// Fiber = (Calories/1000)*14 ; Carbs fill the calories left after protein & fat.
const MODES = {
  fatLoss: {
    id: 'fatLoss',
    label: 'Fat Loss',
    subtitle: 'Fat Loss • Reduce belly fat',
    stepsPerKg: 150,
    caloriesPerKg: 24,
    proteinPerGoalKg: 1.9,
    fatPerKg: 0.7,
    fiberPer1000Kcal: 14,
    proteinNote: 'Preserves muscle in a deficit',
    note: '<strong>No spot reduction:</strong> Fat can\'t be targeted from the belly alone. Belly fat drops through an overall calorie deficit, daily steps, high protein, sleep, and strength training 2–4× per week.',
    recalcNote: '<strong>Recalculate every 2–4 weeks</strong> as your weight changes — your targets are based on current weight, so they should drop gradually with you.',
  },
  maintenance: {
    id: 'maintenance',
    label: 'Maintenance',
    subtitle: 'Maintenance • Hold weight, keep muscle',
    stepsPerKg: 125,
    caloriesPerKg: 31,
    proteinPerGoalKg: 1.6,
    fatPerKg: 0.8,
    fiberPer1000Kcal: 14,
    proteinNote: 'Supports muscle & recovery',
    note: '<strong>Maintenance is a range, not a point:</strong> Weigh yourself a few times a week and watch the 2-week average. If it drifts up or down by more than ~0.5 kg, adjust calories by 100–200 kcal and re-check. Keep strength training 2–4× per week to hold muscle.',
    recalcNote: '<strong>Recheck every 4 weeks</strong> — or sooner if your activity, steps, or training volume changes, since maintenance calories move with how much you move.',
  },
  muscleGain: {
    id: 'muscleGain',
    label: 'Muscle Gain',
    subtitle: 'Muscle Gain • Lean surplus',
    stepsPerKg: 100,
    caloriesPerKg: 34,
    proteinPerGoalKg: 2.0,
    fatPerKg: 0.9,
    fiberPer1000Kcal: 14,
    proteinNote: 'Building block for new muscle',
    note: '<strong>Lean gain, not a free-for-all:</strong> A small surplus + progressive strength training 3–5× per week builds muscle; a huge surplus mostly adds fat. Aim to gain roughly 0.25–0.5% of body weight per week (beginners) and less as you advance. Prioritise sleep and spread protein across 3–5 meals.',
    recalcNote: '<strong>Recalculate every 2–4 weeks</strong> as your weight rises — your targets are based on current weight, so they should climb gradually with you. If weight isn\'t moving after 2–3 weeks, add ~150 kcal.',
  },
};

const $ = (id) => document.getElementById(id);
const els = {
  name: $('name'), cw: $('cw'), gw: $('gw'), height: $('height'), age: $('age'),
  cwError: $('cwError'), gwError: $('gwError'), heightError: $('heightError'), ageError: $('ageError'),
  warnings: $('warnings'), outCalories: $('outCalories'), outSteps: $('outSteps'),
  outProtein: $('outProtein'), outFat: $('outFat'), outCarbs: $('outCarbs'), outFiber: $('outFiber'),
  kcalProtein: $('kcalProtein'), kcalFat: $('kcalFat'), kcalCarbs: $('kcalCarbs'),
  pctProtein: $('pctProtein'), pctFat: $('pctFat'), pctCarbs: $('pctCarbs'),
  reconcileLine: $('reconcileLine'), donut: $('donut'), donutTotal: $('donutTotal'),
  progressLabel: $('progressLabel'), progressPct: $('progressPct'), progressBar: $('progressBar'),
  healthyRangeText: $('healthyRangeText'), calorieNote: $('calorieNote'), stepsNote: $('stepsNote'),
  proteinFormula: $('proteinFormula'), fatFormula: $('fatFormula'), proteinNote: $('proteinNote'),
  modePill: $('modePill'), brandSubtitle: $('brandSubtitle'), modeNote: $('modeNote'), recalcNote: $('recalcNote'),
  formulaList: $('formulaList'),
  resultsTitle: $('resultsTitle'), testBadge: $('testBadge'), testLog: $('testLog'),
  historyList: $('historyList'),
};

let sex = 'male';
let modeId = 'fatLoss';
const mode = () => MODES[modeId];

// ---------- Pure calculation (testable, no DOM) ----------
function calcMacros({ cw, gw, sex: s }, m = MODES.fatLoss) {
  const stepsRaw = cw * m.stepsPerKg;
  let caloriesRaw = cw * m.caloriesPerKg;
  const floor = s === 'female' ? 1200 : 1500;
  let floorApplied = false;
  if (caloriesRaw < floor) { caloriesRaw = floor; floorApplied = true; }

  const calories = Math.round(caloriesRaw / 10) * 10;
  const steps = Math.round(stepsRaw / 100) * 100;
  const protein = Math.round(gw * m.proteinPerGoalKg);
  const fat = Math.round(cw * m.fatPerKg);
  const fiber = Math.round(((calories / 1000) * m.fiberPer1000Kcal) * 10) / 10;
  const carbs = Math.round((calories - protein * 4 - fat * 9) / 4);

  const kcalProtein = protein * 4, kcalFat = fat * 9, kcalCarbs = carbs * 4;
  const totalMacroKcal = kcalProtein + kcalFat + kcalCarbs;
  return { steps, calories, protein, fat, fiber, carbs, kcalProtein, kcalFat, kcalCarbs, totalMacroKcal, floorApplied, floor };
}

function bmi(weightKg, heightCm) {
  const m = heightCm / 100;
  return weightKg / (m * m);
}
function healthyRange(heightCm) {
  const m = heightCm / 100;
  return { low: Math.round(18.5 * m * m * 10) / 10, high: Math.round(24.9 * m * m * 10) / 10 };
}

// ---------- Validation ----------
function validate() {
  let ok = true;
  const cw = parseFloat(els.cw.value), gw = parseFloat(els.gw.value);
  const h = parseFloat(els.height.value), age = parseFloat(els.age.value);
  const setErr = (el, msg) => { el.textContent = msg || ''; if (msg) ok = false; };

  setErr(els.cwError, (!cw || cw < 35 || cw > 250) ? 'Enter a weight between 35 and 250 kg.' : '');
  setErr(els.gwError, (!gw || gw < 35 || gw > 250) ? 'Enter a goal weight between 35 and 250 kg.' : '');
  setErr(els.heightError, (!h || h < 120 || h > 230) ? 'Enter a height between 120 and 230 cm.' : '');
  setErr(els.ageError, (!age || age < 10 || age > 100) ? 'Enter an age between 10 and 100.' : '');
  if (cw && gw && modeId === 'fatLoss' && gw > cw) { els.gwError.textContent = 'In Fat Loss mode, goal weight must be less than or equal to current weight.'; ok = false; }
  if (cw && gw && modeId === 'muscleGain' && gw < cw) { els.gwError.textContent = 'In Muscle Gain mode, goal weight must be greater than or equal to current weight.'; ok = false; }
  return ok;
}

// ---------- Donut chart (SVG) ----------
function drawDonut(p, f, c) {
  const total = Math.max(p + f + c, 1);
  const parts = [
    { v: p, color: '#7c3aed' }, { v: f, color: '#f59e0b' }, { v: c, color: '#0ea5e9' }
  ];
  const R = 72, C = 2 * Math.PI * R, cx = 90, cy = 90;
  let offset = 0, svg = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#e5e7eb" stroke-width="20"/>`;
  for (const part of parts) {
    const len = (part.v / total) * C;
    svg += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${part.color}" stroke-width="20"
      stroke-dasharray="${Math.max(len - 2, 0)} ${C}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="butt"/>`;
    offset += len;
  }
  els.donut.innerHTML = svg;
}

// ---------- Mode UI sync ----------
function syncModeUI() {
  const m = mode();
  document.querySelectorAll('.mode-seg').forEach(b => b.classList.toggle('active', b.dataset.mode === modeId));
  els.modePill.textContent = 'Mode: ' + m.label;
  els.brandSubtitle.textContent = m.subtitle;
  document.title = 'Daily Macros Calculator — ' + m.label;
  els.modeNote.innerHTML = m.note;
  els.recalcNote.innerHTML = m.recalcNote;
  els.proteinNote.textContent = m.proteinNote;
  els.formulaList.innerHTML = `
    <li><b>Steps</b> = CW × ${m.stepsPerKg}</li>
    <li><b>Calories</b> = CW × ${m.caloriesPerKg} (with safety floor: 1,200 kcal women / 1,500 kcal men)</li>
    <li><b>Protein</b> = GW × ${m.proteinPerGoalKg} — based on goal weight</li>
    <li><b>Fat</b> = CW × ${m.fatPerKg}</li>
    <li><b>Fiber</b> = (Calories ÷ 1000) × 14</li>
    <li><b>Carbs</b> = (Calories − Protein×4 − Fat×9) ÷ 4 — fills the remainder so macros = calories</li>`;
}

function setMode(id, { adjustGoal = true } = {}) {
  if (!MODES[id]) return;
  modeId = id;
  const cw = parseFloat(els.cw.value), gw = parseFloat(els.gw.value);
  if (adjustGoal && cw && gw) {
    // Keep the goal valid for the new mode so switching never lands on an error.
    if (id === 'maintenance') els.gw.value = cw;
    else if (id === 'muscleGain' && gw <= cw) els.gw.value = Math.min(cw + 5, 250);
    else if (id === 'fatLoss' && gw > cw) els.gw.value = Math.max(cw - 5, 35);
  }
  syncModeUI();
}

// ---------- Render ----------
function render() {
  const valid = validate();
  const cw = parseFloat(els.cw.value) || 0, gw = parseFloat(els.gw.value) || 0;
  const h = parseFloat(els.height.value) || 0, age = parseFloat(els.age.value) || 0;
  const name = els.name.value.trim();
  const m = mode();
  els.resultsTitle.textContent = name ? `${name}'s daily targets` : 'Your daily targets';
  if (!valid || !cw || !gw) return;

  const r = calcMacros({ cw, gw, sex }, m);
  els.outCalories.textContent = r.calories.toLocaleString();
  els.outSteps.textContent = r.steps.toLocaleString();
  els.outProtein.textContent = r.protein;
  els.outFat.textContent = r.fat;
  els.outCarbs.textContent = r.carbs;
  els.outFiber.textContent = r.fiber.toFixed(1);
  els.kcalProtein.textContent = r.kcalProtein.toLocaleString();
  els.kcalFat.textContent = r.kcalFat.toLocaleString();
  els.kcalCarbs.textContent = r.kcalCarbs.toLocaleString();
  els.donutTotal.textContent = r.calories.toLocaleString();
  els.calorieNote.textContent = r.floorApplied ? `Raised to safety floor (${r.floor.toLocaleString()} kcal)` : `CW × ${m.caloriesPerKg}`;
  els.stepsNote.textContent = `CW × ${m.stepsPerKg} • walk daily`;
  els.proteinFormula.textContent = `GW × ${m.proteinPerGoalKg}`;
  els.fatFormula.textContent = `CW × ${m.fatPerKg}`;

  const pct = (k) => Math.round((k / r.calories) * 100);
  els.pctProtein.textContent = pct(r.kcalProtein) + '%';
  els.pctFat.textContent = pct(r.kcalFat) + '%';
  els.pctCarbs.textContent = pct(r.kcalCarbs) + '%';
  drawDonut(r.kcalProtein, r.kcalFat, r.kcalCarbs);

  const diff = r.totalMacroKcal - r.calories;
  els.reconcileLine.textContent = diff === 0
    ? `✓ Check: ${r.protein}×4 + ${r.fat}×9 + ${r.carbs}×4 = ${r.totalMacroKcal.toLocaleString()} kcal — matches your calorie target.`
    : `✓ Check: ${r.protein}×4 + ${r.fat}×9 + ${r.carbs}×4 = ${r.totalMacroKcal.toLocaleString()} kcal (within ${Math.abs(diff)} kcal of ${r.calories.toLocaleString()} due to rounding).`;

  // Progress (wording depends on mode)
  const delta = Math.round((gw - cw) * 10) / 10; // + gain, - lose
  if (modeId === 'fatLoss') {
    els.progressLabel.textContent = delta < 0 ? `${Math.abs(delta)} kg to lose` : 'At goal weight';
  } else if (modeId === 'muscleGain') {
    els.progressLabel.textContent = delta > 0 ? `${delta} kg to gain` : 'At goal weight';
  } else {
    els.progressLabel.textContent = delta === 0 ? `Maintaining at ${cw} kg` : `${Math.abs(delta)} kg ${delta > 0 ? 'above' : 'below'} current weight`;
  }
  els.progressPct.textContent = cw ? `${Math.round((Math.abs(delta) / cw) * 100)}% of current weight` : '';
  els.progressBar.style.width = Math.min(Math.max((Math.abs(delta) / cw) * 100, modeId === 'maintenance' && delta === 0 ? 100 : 0), 100) + '%';

  // Warnings
  const warns = [];
  if (h) {
    const range = healthyRange(h);
    els.healthyRangeText.textContent = `Healthy weight range at ${h} cm (BMI 18.5–24.9): ${range.low}–${range.high} kg. Your goal BMI is ${bmi(gw, h).toFixed(1)}.`;
    if (bmi(gw, h) < 18.5) warns.push(`<div class="alert warn">⚠️ <b>Goal weight is below a healthy BMI (18.5).</b> At ${h} cm, a healthy goal is ${range.low}–${range.high} kg. Consider raising your goal to at least ${range.low} kg and check with a clinician.</div>`);
    if (modeId === 'muscleGain' && bmi(gw, h) >= 30) warns.push(`<div class="alert warn">⚠️ <b>Goal BMI is ${bmi(gw, h).toFixed(1)} (30+).</b> Gaining further at this point usually adds more fat than muscle. Consider a smaller goal, a maintenance phase, or checking with a clinician first.</div>`);
    else if (modeId === 'muscleGain' && bmi(gw, h) >= 25) warns.push(`<div class="alert info">ℹ️ Goal BMI is ${bmi(gw, h).toFixed(1)} (above 24.9). That's common for muscular builds — just keep the surplus small and watch your waist measurement, not only the scale.</div>`);
  }
  if (modeId === 'maintenance' && Math.abs(delta) > 2) warns.push(`<div class="alert info">ℹ️ <b>Maintenance usually means GW = CW.</b> Your goal is ${Math.abs(delta)} kg ${delta > 0 ? 'above' : 'below'} your current weight — set GW to ${cw} kg to maintain, or switch to ${delta > 0 ? 'Muscle Gain' : 'Fat Loss'} mode.</div>`);
  if (r.floorApplied) warns.push(`<div class="alert warn">⚠️ <b>Calories raised to the safety floor (${r.floor.toLocaleString()} kcal).</b> CW × ${m.caloriesPerKg} gave a value below the minimum for ${sex === 'female' ? 'women (1,200)' : 'men (1,500)'}. Eating below this risks muscle loss, nutrient gaps, and hormonal issues — so we raised it.</div>`);
  if (age && age < 18) warns.push(`<div class="alert warn">⚠️ <b>Under 18:</b> Please don't follow a calorie ${modeId === 'fatLoss' ? 'deficit' : 'target'} without guidance from a doctor or registered dietitian.</div>`);
  els.warnings.innerHTML = warns.join('');

  saveInputs();
}

// ---------- localStorage: last inputs + history ----------
const LS_INPUTS = 'dmc_last_inputs_v1', LS_HISTORY = 'dmc_history_v1', LS_THEME = 'dmc_theme';
function saveInputs() {
  localStorage.setItem(LS_INPUTS, JSON.stringify({ name: els.name.value, cw: els.cw.value, gw: els.gw.value, height: els.height.value, age: els.age.value, sex, modeId }));
}
function loadInputs() {
  try {
    const d = JSON.parse(localStorage.getItem(LS_INPUTS) || 'null');
    if (!d) return;
    if (d.name) els.name.value = d.name;
    if (d.cw) els.cw.value = d.cw; if (d.gw) els.gw.value = d.gw;
    if (d.height) els.height.value = d.height; if (d.age) els.age.value = d.age;
    if (d.sex) setSex(d.sex);
    if (d.modeId && MODES[d.modeId]) modeId = d.modeId;
  } catch {}
}
function getHistory() { try { return JSON.parse(localStorage.getItem(LS_HISTORY) || '[]'); } catch { return []; } }
function renderHistory() {
  const list = getHistory();
  if (!list.length) { els.historyList.innerHTML = '<p class="muted">No saved entries yet. Hit “Save to History” to track progress over time.</p>'; return; }
  els.historyList.innerHTML = list.slice().reverse().map(e => `
    <div class="history-item"><span><b>${e.date}</b> ${e.name ? '• ' + e.name : ''} • ${e.modeLabel || 'Fat Loss'}<br>CW ${e.cw} kg → GW ${e.gw} kg</span>
    <span>${e.calories} kcal • P ${e.protein}g • F ${e.fat}g • C ${e.carbs}g • Fiber ${e.fiber}g • ${e.steps.toLocaleString()} steps</span></div>`).join('');
}

// ---------- Automated reference tests (all 3 modes) ----------
function runReferenceTests() {
  const cases = [
    { label: 'Fat Loss CW80/GW68', m: MODES.fatLoss, cw: 80, gw: 68, expected: { steps: 12000, calories: 1920, protein: 129, fat: 56, fiber: 26.9, carbs: 225 } },
    { label: 'Maintenance CW80/GW80', m: MODES.maintenance, cw: 80, gw: 80, expected: { steps: 10000, calories: 2480, protein: 128, fat: 64, fiber: 34.7, carbs: 348 } },
    { label: 'Muscle Gain CW80/GW85', m: MODES.muscleGain, cw: 80, gw: 85, expected: { steps: 8000, calories: 2720, protein: 170, fat: 72, fiber: 38.1, carbs: 348 } },
  ];
  const results = cases.map(c => {
    const r = calcMacros({ cw: c.cw, gw: c.gw, sex: 'male' }, c.m);
    const checks = Object.entries(c.expected).map(([k, v]) => ({ k, pass: r[k] === v, got: r[k], want: v }));
    return { label: c.label, checks, pass: checks.every(x => x.pass) };
  });
  const allPass = results.every(r => r.pass);
  console.log(`[Daily Macros] Reference tests ${allPass ? 'PASS ✅' : 'FAIL ❌'}`, results);
  els.testBadge.textContent = allPass ? '✓ Reference tests PASS (3 modes)' : '✗ Reference test FAIL';
  els.testBadge.style.background = allPass ? '#dcfce7' : '#fee2e2';
  els.testLog.textContent = results.map(r =>
    `${r.label}: ` + r.checks.map(c => `${c.k} ${c.got}${c.pass ? ' ✓' : ' ✗ expected ' + c.want}`).join(' • ') + (r.pass ? ' — PASS' : ' — FAIL')
  ).join('\n');
  return allPass;
}

// ---------- Events ----------
function setSex(s) {
  sex = s;
  document.querySelectorAll('#sexGroup .seg').forEach(b => b.classList.toggle('active', b.dataset.sex === s));
}
document.querySelectorAll('#sexGroup .seg').forEach(b => b.addEventListener('click', () => { setSex(b.dataset.sex); render(); }));
document.querySelectorAll('.mode-seg').forEach(b => b.addEventListener('click', () => { setMode(b.dataset.mode); render(); }));
[els.name, els.cw, els.gw, els.height, els.age].forEach(el => el.addEventListener('input', render));
$('saveBtn').addEventListener('click', () => {
  if (!validate()) return;
  const cw = parseFloat(els.cw.value), gw = parseFloat(els.gw.value);
  const r = calcMacros({ cw, gw, sex }, mode());
  const hist = getHistory();
  hist.push({ date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }), name: els.name.value.trim(), modeId, modeLabel: mode().label, cw, gw, ...r });
  localStorage.setItem(LS_HISTORY, JSON.stringify(hist.slice(-50)));
  renderHistory();
});
$('clearHistory').addEventListener('click', () => { localStorage.removeItem(LS_HISTORY); renderHistory(); });
$('resetBtn').addEventListener('click', () => {
  els.name.value = ''; els.cw.value = 80; els.height.value = 175; els.age.value = 32; setSex('male');
  els.gw.value = modeId === 'maintenance' ? 80 : modeId === 'muscleGain' ? 85 : 68;
  render();
});

// Theme
const themeToggle = $('themeToggle');
function applyTheme(t) { document.documentElement.dataset.theme = t; themeToggle.textContent = t === 'dark' ? '☀️' : '🌙'; localStorage.setItem(LS_THEME, t); }
themeToggle.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
applyTheme(localStorage.getItem(LS_THEME) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

// PWA install prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; $('installBtn').classList.remove('hidden'); });
$('installBtn').addEventListener('click', async () => { if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $('installBtn').classList.add('hidden'); } });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js').catch(err => console.warn('SW registration failed', err));

// Init
loadInputs();
syncModeUI();
render();
renderHistory();
runReferenceTests();
