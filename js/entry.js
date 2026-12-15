const form = $('#entryForm'), monthSelect = $('#month');
fillMonthSelect(monthSelect, defaultMonths(), currentMonth());
$('#category').innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.label}</option>`).join('');
form.date.value = todayISO();
const entryType = () => form.type.value;

function updateForm() {                       // income has no category
  $('#catWrap').hidden = entryType() === 'income';
  updatePreview();
}
function updatePreview() {
  const box = $('#preview'), amount = Number(form.amount.value), date = form.date.value;
  box.classList.remove('bad');
  if (entryType() === 'income') { box.textContent = 'Income is recorded but does not change the remaining budget.'; return; }
  if (!isValidDate(date)) { box.textContent = 'Choose a date to see the effect on that month\'s budget.'; return; }
  const month = date.slice(0, 7), s = monthSummary(month);
  if (!s.budget) { box.textContent = `No budget is set for ${monthLabel(month)}. Set one below.`; return; }
  if (!(amount > 0)) { box.textContent = `${formatTaka(s.remaining)} left of the ${monthLabel(month)} budget right now.`; return; }
  const after = s.remaining - amount;
  box.classList.toggle('bad', after < 0);
  box.textContent = after < 0 ? `This would put you ${formatTaka(-after)} over the ${monthLabel(month)} budget.`
    : `After this expense, ${formatTaka(after)} of the ${formatTaka(s.budget)} budget would be left for ${monthLabel(month)}.`;
}

function validateEntry() {
  const errs = {}, desc = form.description.value.trim(), amount = Number(form.amount.value);
  if (desc.length < 2 || desc.length > 60) errs.description = 'Enter a description of 2 to 60 characters.';
  if (!form.amount.value || !(amount > 0) || amount > 10000000) errs.amount = 'Enter an amount between 1 and 10,000,000.';
  if (!isValidDate(form.date.value)) errs.date = 'Choose a valid date.';
  if (form.note.value.length > 120) errs.note = 'Keep the note under 120 characters.';
  ['description', 'amount', 'date', 'note'].forEach(k => $('#e-' + k).textContent = errs[k] || '');
  return Object.keys(errs).length === 0;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validateEntry()) return;
  const type = entryType();
  addEntry({type, description: form.description.value.trim(), category: type === 'income' ? 'income' : form.category.value,
            amount: Number(form.amount.value), date: form.date.value, note: form.note.value.trim()});
  monthSelect.value = form.date.value.slice(0, 7) in Object.fromEntries(defaultMonths().map(m => [m, 1])) ? form.date.value.slice(0, 7) : monthSelect.value;
  form.description.value = ''; form.amount.value = ''; form.note.value = '';
  showToast('Entry added'); renderAll();
});
form.addEventListener('input', updatePreview);
form.addEventListener('change', updateForm);

$('#budgetForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = Number($('#budgetInput').value);
  if (!(v > 0) || v > 10000000) { $('#e-budget').textContent = 'Enter a budget between 1 and 10,000,000.'; return; }
  $('#e-budget').textContent = '';
  setBudget(monthSelect.value, v); showToast(`Budget saved for ${monthLabel(monthSelect.value)}`); renderAll();
});

function renderMonthList() {
  const month = monthSelect.value, s = monthSummary(month);
  $('#budgetInput').value = s.budget || '';
  $('#budgetNote').textContent = s.budget ? `${formatTaka(s.remaining)} left of ${formatTaka(s.budget)}` : 'No budget set for this month.';
  const rows = withRunningBalance(s.entries, s.budget);
  $('#monthList').innerHTML = rows.length ? rows.map(e => entryItem(e, true)).join('') : emptyState('No entries this month yet.');
}
function renderAll() { renderMonthList(); updatePreview(); }
$('#monthList').addEventListener('click', async e => {
  const id = e.target.dataset.delete; if (!id) return;
  const entry = getEntries().find(x => x.id === id);
  if (await confirmDelete(`Delete "${entry.description}"?`)) { deleteEntry(id); showToast('Entry deleted'); renderAll(); }
});
monthSelect.addEventListener('change', renderAll);
initPage(renderAll); updateForm(); renderAll();
