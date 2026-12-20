// Daily Macros Calculator — Modular engine (add Maintenance / Muscle Gain later)
// Modes registry: each mode defines its own multipliers
const MODES = {
  fatLoss: {
    id: 'fatLoss',
    label: 'Fat Loss (reduce belly fat)',
    stepsPerKg: 150,
    caloriesPerKg: 24,
    proteinPerGoalKg: 1.9,
    fatPerKg: 0.7,
    fiberPer1000Kcal: 14,
  }
  // maintenance: { ... }, muscleGain: { ... } — add here later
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
  healthyRangeText: $('healthyRangeText'), calorieNote: $('calorieNote'),
  resultsTitle: $('resultsTitle'), testBadge: $('testBadge'), testLog: $('testLog'),
  historyList: $('historyList'),
};

let sex = 'male';

// ---------- Pure calculation (testable, no DOM) ----------
function calcMacros({ cw, gw, sex: s }, mode = MODES.fatLoss) {
  const stepsRaw = cw * mode.stepsPerKg;
  let caloriesRaw = cw * mode.caloriesPerKg;
  const floor = s === 'female' ? 1200 : 1500;
  let floorApplied = false;
  if (caloriesRaw < floor) { caloriesRaw = floor; floorApplied = true; }

  const calories = Math.round(caloriesRaw / 10) * 10;
  const steps = Math.round(stepsRaw / 100) * 100;
  const protein = Math.round(gw * mode.proteinPerGoalKg);
  const fat = Math.round(cw * mode.fatPerKg);
  const fiber = Math.round(((calories / 1000) * mode.fiberPer1000Kcal) * 10) / 10;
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
  if (cw && gw && gw > cw) { els.gwError.textContent = 'In Fat Loss mode, goal weight must be less than or equal to current weight.'; ok = false; }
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

// ---------- Render ----------
function render() {
  const valid = validate();
  const cw = parseFloat(els.cw.value) || 0, gw = parseFloat(els.gw.value) || 0;
  const h = parseFloat(els.height.value) || 0, age = parseFloat(els.age.value) || 0;
  const name = els.name.value.trim();
  els.resultsTitle.textContent = name ? `${name}'s daily targets` : 'Your daily targets';
  if (!valid || !cw || !gw) return;

  const r = calcMacros({ cw, gw, sex });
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
  els.calorieNote.textContent = r.floorApplied ? `Raised to safety floor (${r.floor.toLocaleString()} kcal)` : 'CW × 24';

  const pct = (k) => Math.round((k / r.calories) * 100);
  els.pctProtein.textContent = pct(r.kcalProtein) + '%';
  els.pctFat.textContent = pct(r.kcalFat) + '%';
  els.pctCarbs.textContent = pct(r.kcalCarbs) + '%';
  drawDonut(r.kcalProtein, r.kcalFat, r.kcalCarbs);

  const diff = r.totalMacroKcal - r.calories;
  els.reconcileLine.textContent = diff === 0
    ? `✓ Check: ${r.protein}×4 + ${r.fat}×9 + ${r.carbs}×4 = ${r.totalMacroKcal.toLocaleString()} kcal — matches your calorie target.`
    : `✓ Check: ${r.protein}×4 + ${r.fat}×9 + ${r.carbs}×4 = ${r.totalMacroKcal.toLocaleString()} kcal (within ${Math.abs(diff)} kcal of ${r.calories.toLocaleString()} due to rounding).`;

  // Progress
  const toLose = Math.round((cw - gw) * 10) / 10;
  els.progressLabel.textContent = toLose > 0 ? `${toLose} kg to lose` : toLose === 0 ? 'At goal weight' : '';
  els.progressPct.textContent = cw ? `${Math.round((toLose / cw) * 100)}% of current weight` : '';
  els.progressBar.style.width = Math.min(Math.max((toLose / cw) * 100, 0), 100) + '%';

  // Warnings
  const warns = [];
  if (h) {
    const range = healthyRange(h);
    els.healthyRangeText.textContent = `Healthy weight range at ${h} cm (BMI 18.5–24.9): ${range.low}–${range.high} kg. Your goal BMI is ${bmi(gw, h).toFixed(1)}.`;
    if (bmi(gw, h) < 18.5) warns.push(`<div class="alert warn">⚠️ <b>Goal weight is below a healthy BMI (18.5).</b> At ${h} cm, a healthy goal is ${range.low}–${range.high} kg. Consider raising your goal to at least ${range.low} kg and check with a clinician.</div>`);
  }
  if (r.floorApplied) warns.push(`<div class="alert warn">⚠️ <b>Calories raised to the safety floor (${r.floor.toLocaleString()} kcal).</b> CW × 24 gave a value below the minimum for ${sex === 'female' ? 'women (1,200)' : 'men (1,500)'}. Eating below this risks muscle loss, nutrient gaps, and hormonal issues — so we raised it.</div>`);
  if (age && age < 18) warns.push(`<div class="alert warn">⚠️ <b>Under 18:</b> Please don't follow a calorie deficit without guidance from a doctor or registered dietitian.</div>`);
  els.warnings.innerHTML = warns.join('');

  saveInputs();
}

// ---------- localStorage: last inputs + history ----------
const LS_INPUTS = 'dmc_last_inputs_v1', LS_HISTORY = 'dmc_history_v1', LS_THEME = 'dmc_theme';
function saveInputs() {
  localStorage.setItem(LS_INPUTS, JSON.stringify({ name: els.name.value, cw: els.cw.value, gw: els.gw.value, height: els.height.value, age: els.age.value, sex }));
}
function loadInputs() {
  try {
    const d = JSON.parse(localStorage.getItem(LS_INPUTS) || 'null');
    if (!d) return;
    if (d.name) els.name.value = d.name;
    if (d.cw) els.cw.value = d.cw; if (d.gw) els.gw.value = d.gw;
    if (d.height) els.height.value = d.height; if (d.age) els.age.value = d.age;
    if (d.sex) setSex(d.sex);
  } catch {}
}
function getHistory() { try { return JSON.parse(localStorage.getItem(LS_HISTORY) || '[]'); } catch { return []; } }
function renderHistory() {
  const list = getHistory();
  if (!list.length) { els.historyList.innerHTML = '<p class="muted">No saved entries yet. Hit “Save to History” to track progress over time.</p>'; return; }
  els.historyList.innerHTML = list.slice().reverse().map(e => `
    <div class="history-item"><span><b>${e.date}</b> ${e.name ? '• ' + e.name : ''}<br>CW ${e.cw} kg → GW ${e.gw} kg</span>
    <span>${e.calories} kcal • P ${e.protein}g • F ${e.fat}g • C ${e.carbs}g • Fiber ${e.fiber}g • ${e.steps.toLocaleString()} steps</span></div>`).join('');
}

// ---------- Automated reference test ----------
function runReferenceTest() {
  const r = calcMacros({ cw: 80, gw: 68, sex: 'male' });
  const expected = { steps: 12000, calories: 1920, protein: 129, fat: 56, fiber: 26.9, carbs: 225 };
  const checks = Object.entries(expected).map(([k, v]) => ({ k, pass: r[k] === v, got: r[k], want: v }));
  const allPass = checks.every(c => c.pass);
  console.log(`[Daily Macros] Reference test ${allPass ? 'PASS ✅' : 'FAIL ❌'}`, checks);
  els.testBadge.textContent = allPass ? '✓ Reference test PASS' : '✗ Reference test FAIL';
  els.testBadge.style.background = allPass ? '#dcfce7' : '#fee2e2';
  els.testLog.textContent = `Automated check (CW 80, GW 68): ` + checks.map(c => `${c.k}: ${c.got}${c.pass ? ' ✓' : ' ✗ expected ' + c.want}`).join(' • ') + (allPass ? ' — PASS' : ' — FAIL');
  return allPass;
}

// ---------- Events ----------
function setSex(s) {
  sex = s;
  document.querySelectorAll('.seg').forEach(b => b.classList.toggle('active', b.dataset.sex === s));
}
document.querySelectorAll('.seg').forEach(b => b.addEventListener('click', () => { setSex(b.dataset.sex); render(); }));
[els.name, els.cw, els.gw, els.height, els.age].forEach(el => el.addEventListener('input', render));
$('saveBtn').addEventListener('click', () => {
  if (!validate()) return;
  const cw = parseFloat(els.cw.value), gw = parseFloat(els.gw.value);
  const r = calcMacros({ cw, gw, sex });
  const hist = getHistory();
  hist.push({ date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }), name: els.name.value.trim(), cw, gw, ...r });
  localStorage.setItem(LS_HISTORY, JSON.stringify(hist.slice(-50)));
  renderHistory();
});
$('clearHistory').addEventListener('click', () => { localStorage.removeItem(LS_HISTORY); renderHistory(); });
$('resetBtn').addEventListener('click', () => {
  els.name.value = ''; els.cw.value = 80; els.gw.value = 68; els.height.value = 175; els.age.value = 32; setSex('male'); render();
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
render();
renderHistory();
runReferenceTest();
