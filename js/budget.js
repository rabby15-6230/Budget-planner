// Calculations: totals, remaining budget, filters
const entriesInMonth = (list, month) => list.filter(e => e.date.slice(0, 7) === month);
const sumType = (list, type) => list.filter(e => e.type === type).reduce((s, e) => s + e.amount, 0);

function monthSummary(month) {
  const entries = entriesInMonth(getEntries(), month), budget = Number(getBudgets()[month]) || 0;
  const spent = sumType(entries, 'expense'), income = sumType(entries, 'income');
  return {entries, budget, spent, income, remaining: budget - spent, usedPct: budget ? spent / budget * 100 : 0};
}
function spendingByCategory(list) {
  const totals = {};
  list.filter(e => e.type === 'expense').forEach(e => totals[e.category] = (totals[e.category] || 0) + e.amount);
  return Object.entries(totals).map(([id, amount]) => ({category: categoryById(id), amount})).sort((a, b) => b.amount - a.amount);
}
const lastMonths = (endKey, n = 6) => Array.from({length: n}, (_, i) => shiftMonth(endKey, i - (n - 1)));
const monthlyComparison = endKey => lastMonths(endKey).map(m => { const s = monthSummary(m); return {month: m, budget: s.budget, spent: s.spent}; });

function filterEntries(list, {month, type, category, query}) {
  const q = (query || '').trim().toLowerCase();
  return list.filter(e => (!month || e.date.slice(0, 7) === month) && (!type || e.type === type) &&
    (!category || e.category === category) && (!q || (e.description + ' ' + (e.note || '')).toLowerCase().includes(q)))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}
// Budget left after each expense of one month (oldest first), returned newest first
function withRunningBalance(list, budget) {
  let left = budget;
  const asc = [...list].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  const out = asc.map(e => { if (e.type === 'expense') left -= e.amount; return {...e, balance: e.type === 'expense' ? left : null}; });
  return out.reverse();
}
// Share of the month that has passed, and the daily allowance for the days left
function monthProgress(month) {
  const cur = currentMonth(), days = daysInMonth(month), today = new Date().getDate();
  if (month < cur) return {elapsedPct: 100, daysLeft: 0};
  if (month > cur) return {elapsedPct: 0, daysLeft: days};
  return {elapsedPct: today / days * 100, daysLeft: days - today + 1};
}
