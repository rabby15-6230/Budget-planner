// Money, date and text helpers
const $ = (sel, root = document) => root.querySelector(sel);
const pad = n => String(n).padStart(2, '0');
const formatTaka = n => (n < 0 ? '-' : '') + '৳' + Math.round(Math.abs(n)).toLocaleString('en-US');
const monthKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const currentMonth = () => monthKey(new Date());
const todayISO = () => { const d = new Date(); return `${monthKey(d)}-${pad(d.getDate())}`; };
function shiftMonth(key, n) { const [y, m] = key.split('-').map(Number); return monthKey(new Date(y, m - 1 + n, 1)); }
function daysInMonth(key) { const [y, m] = key.split('-').map(Number); return new Date(y, m, 0).getDate(); }
function monthLabel(key, short) {
  const [y, m] = key.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-GB', {month: short ? 'short' : 'long', year: short ? '2-digit' : 'numeric'});
}
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const newId = () => 'entry-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
const isValidDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + 'T00:00:00'));
