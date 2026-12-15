const f = {month: $('#fMonth'), type: $('#fType'), category: $('#fCategory'), query: $('#fQuery')};

function monthOptions() {
  const keys = new Set(getEntries().map(e => e.date.slice(0, 7))); keys.add(currentMonth());
  return [...keys].sort().reverse();
}
function setupFilters() {
  const keep = f.month.value;
  fillMonthSelect(f.month, monthOptions(), '', 'All months');
  f.month.value = keep && [...f.month.options].some(o => o.value === keep) ? keep : (keep === '' && f.month.dataset.ready ? '' : currentMonth());
  f.month.dataset.ready = '1';
  f.category.innerHTML = '<option value="">All categories</option>' + CATEGORIES.map(c => `<option value="${c.id}">${c.label}</option>`).join('') + '<option value="income">Income</option>';
}
const currentFilters = () => ({month: f.month.value, type: f.type.value, category: f.category.value, query: f.query.value});

function renderSummary() {
  const shown = filterEntries(getEntries(), currentFilters());
  const income = sumType(shown, 'income'), spent = sumType(shown, 'expense');
  $('#tIncome').textContent = formatTaka(income); $('#tSpent').textContent = formatTaka(spent);
  $('#tNet').textContent = formatTaka(income - spent); $('#tCount').textContent = shown.length;
  renderCategoryBars($('#cats'), spendingByCategory(shown));
  renderMonthChart($('#compare'), monthlyComparison(f.month.value || currentMonth()));
  $('#rows').innerHTML = shown.length ? shown.map(e => `<tr><td>${e.date}</td><td>${escapeHtml(e.description)}${e.note ? `<br><small>${escapeHtml(e.note)}</small>` : ''}</td>
    <td>${escapeHtml(categoryById(e.category).label)}</td><td>${e.type}</td>
    <td class="n ${e.type === 'income' ? 'inc' : 'exp'}">${e.type === 'income' ? '+' : '-'}${formatTaka(e.amount)}</td>
    <td><button class="del" data-delete="${e.id}" aria-label="Delete ${escapeHtml(e.description)}">Delete</button></td></tr>`).join('')
    : `<tr><td colspan="6" class="empty">No entries match these filters.</td></tr>`;
}
const csvCell = v => {                          // quote text; neutralise spreadsheet formulas
  let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
};
$('#exportBtn').addEventListener('click', () => {
  const shown = filterEntries(getEntries(), currentFilters());
  if (!shown.length) return showToast('Nothing to export for these filters.');
  const lines = [['Date','Type','Category','Description','Amount','Note'].join(',')].concat(shown.map(e =>
    [e.date, e.type, categoryById(e.category).label, e.description, e.amount, e.note].map(csvCell).join(',')));
  const url = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], {type: 'text/csv;charset=utf-8'}));
  const a = Object.assign(document.createElement('a'), {href: url, download: `budget-${f.month.value || 'all'}.csv`});
  a.click(); URL.revokeObjectURL(url); showToast('CSV file downloaded');
});
$('#clearFilters').addEventListener('click', () => { f.month.value = currentMonth(); f.type.value = f.category.value = f.query.value = ''; renderSummary(); });
$('#rows').addEventListener('click', async e => {
  const id = e.target.dataset.delete; if (!id) return;
  const entry = getEntries().find(x => x.id === id);
  if (await confirmDelete(`Delete "${entry.description}"?`)) { deleteEntry(id); showToast('Entry deleted'); renderSummary(); }
});
Object.values(f).forEach(el => el.addEventListener('input', renderSummary));
f.month.value = currentMonth();
setupFilters();
initPage(() => { setupFilters(); renderSummary(); });
renderSummary();
