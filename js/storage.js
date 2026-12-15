// Local Storage: load, save, add and delete
const KEYS = {entries: 'budgetPlanner.entries', budgets: 'budgetPlanner.budgets'};

function readJson(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
  catch (e) { return fallback; }
}
function writeJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch (e) { showToast('Could not save. Check your browser storage settings.'); return false; }
}
const getEntries = () => { const v = readJson(KEYS.entries, []); return Array.isArray(v) ? v : []; };
const getBudgets = () => { const v = readJson(KEYS.budgets, {}); return v && typeof v === 'object' ? v : {}; };
const addEntry = entry => writeJson(KEYS.entries, [...getEntries(), {id: newId(), ...entry}]);
const deleteEntry = id => writeJson(KEYS.entries, getEntries().filter(e => e.id !== id));
const setBudget = (month, amount) => writeJson(KEYS.budgets, {...getBudgets(), [month]: amount});
function loadSampleData() { const s = buildSampleData(); writeJson(KEYS.entries, s.entries); writeJson(KEYS.budgets, s.budgets); }
function clearAllData() { writeJson(KEYS.entries, []); writeJson(KEYS.budgets, {}); }

if (localStorage.getItem(KEYS.entries) === null) loadSampleData();   // first visit
