// Shared UI: toast, dialog, selects, list and chart builders, footer
function showToast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t.timer); t.timer = setTimeout(() => t.classList.remove('show'), 2400);
}
function confirmDelete(message) {
  return new Promise(resolve => {
    let d = $('#confirmDialog');
    if (!d) {
      d = document.createElement('dialog'); d.id = 'confirmDialog';
      d.innerHTML = '<form method="dialog"><p id="confirmText"></p><div class="actions"><button value="cancel" class="ghost">Cancel</button><button value="ok" class="danger">Delete</button></div></form>';
      document.body.appendChild(d);
    }
    $('#confirmText', d).textContent = message;
    d.returnValue = 'cancel'; d.onclose = () => resolve(d.returnValue === 'ok'); d.showModal();
  });
}
const defaultMonths = () => Array.from({length: 8}, (_, i) => shiftMonth(currentMonth(), 2 - i));
function fillMonthSelect(select, keys, selected, allLabel) {
  select.innerHTML = (allLabel ? `<option value="">${allLabel}</option>` : '') +
    keys.map(k => `<option value="${k}">${monthLabel(k)}</option>`).join('');
  select.value = selected;
}
function entryItem(e, deletable) {
  const cat = categoryById(e.category), sign = e.type === 'income' ? '+' : '-';
  const extra = e.balance != null ? ` | ${formatTaka(e.balance)} left` : '';
  return `<li><span><span class="sr">${e.type}: </span>${escapeHtml(e.description)}<small>${escapeHtml(cat.label)} | ${e.date}${extra}</small></span>
    <span class="${e.type === 'income' ? 'inc' : 'exp'}">${sign}${formatTaka(e.amount)}</span>
    ${deletable ? `<button class="del" data-delete="${e.id}" aria-label="Delete ${escapeHtml(e.description)}">Delete</button>` : ''}</li>`;
}
const emptyState = text => `<li class="empty"><img src="assets/images/empty.svg" alt="">${text}</li>`;

function renderCategoryBars(el, items) {
  const total = items.reduce((s, i) => s + i.amount, 0), max = Math.max(...items.map(i => i.amount), 1);
  el.innerHTML = items.length ? items.map(i => `<div class="bar"><span>${escapeHtml(i.category.label)}</span>
    <span class="t"><i style="width:${i.amount / max * 100}%;background:${i.category.color}"></i></span>
    <b>${formatTaka(i.amount)} <small>${Math.round(i.amount / total * 100)}%</small></b></div>`).join('')
    : '<p class="empty">No expenses to chart.</p>';
}
function renderMonthChart(el, data) {
  const max = Math.max(...data.flatMap(d => [d.budget, d.spent]), 1);
  el.innerHTML = `<div class="months" role="img" aria-label="Budget against spending for six months">${data.map(d => `<div>
    <span class="pair"><i style="height:${d.budget / max * 140}px" title="Budget ${formatTaka(d.budget)}"></i>
    <i class="s ${d.spent > d.budget ? 'o' : ''}" style="height:${d.spent / max * 140}px" title="Spent ${formatTaka(d.spent)}"></i></span>
    ${monthLabel(d.month, true)}</div>`).join('')}</div>
    <div class="key"><span><i style="background:#AEBBC8"></i>Budget</span><span><i style="background:#1F5FBF"></i>Spent</span><span><i style="background:#D9482B"></i>Over budget</span></div>`;
}
function initPage(onDataChange) {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => { if (a.getAttribute('href') === page) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); } });
  const foot = $('#siteFooter');
  foot.innerHTML = '<span>Data is saved in this browser.</span><button class="ghost" id="sampleBtn">Load sample data</button><button class="ghost" id="clearBtn">Clear all data</button>';
  $('#sampleBtn').onclick = () => { loadSampleData(); onDataChange(); showToast('Sample data loaded'); };
  $('#clearBtn').onclick = async () => {
    if (await confirmDelete('Clear every entry and budget?')) { clearAllData(); onDataChange(); showToast('All data cleared'); }
  };
}
