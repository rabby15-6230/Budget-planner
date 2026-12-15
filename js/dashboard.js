const monthSelect = $('#month');
fillMonthSelect(monthSelect, defaultMonths(), currentMonth());

function renderDashboard() {
  const month = monthSelect.value, s = monthSummary(month), p = monthProgress(month);
  const hero = $('#hero'), track = $('#track');
  hero.classList.toggle('over', s.budget > 0 && s.remaining < 0);
  track.className = 'track' + (s.usedPct > 100 ? ' over' : s.usedPct >= 80 ? ' warn' : '');
  $('#usedFill').style.width = Math.min(s.usedPct, 100) + '%';
  $('#todayMark').style.left = `calc(${p.elapsedPct}% - 1px)`;
  $('#todayMark').hidden = month !== currentMonth();
  if (!s.budget) {
    $('#remaining').textContent = 'No budget set';
    $('#heroNote').innerHTML = `Set a budget for ${monthLabel(month)} to see what is left. <a href="entry.html" style="color:#fff">Set budget</a>`;
  } else {
    $('#remaining').textContent = formatTaka(s.remaining);
    $('#heroNote').textContent = s.remaining < 0 ? `Over budget by ${formatTaka(-s.remaining)}` : `left of your ${formatTaka(s.budget)} budget for ${monthLabel(month)}`;
  }
  $('#usedLabel').textContent = `${formatTaka(s.spent)} spent`;
  $('#budgetLabel').textContent = s.budget ? `Budget ${formatTaka(s.budget)}` : '';
  $('#sSpent').textContent = formatTaka(s.spent);
  $('#sIncome').textContent = formatTaka(s.income);
  $('#sUsed').textContent = s.budget ? Math.round(s.usedPct) + '%' : 'n/a';
  $('#sElapsed').textContent = Math.round(p.elapsedPct) + '%';
  $('#sPerDay').textContent = s.budget && p.daysLeft && s.remaining > 0 ? formatTaka(s.remaining / p.daysLeft) : 'n/a';
  renderCategoryBars($('#cats'), spendingByCategory(s.entries));
  const latest = [...s.entries].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  $('#latest').innerHTML = latest.length ? latest.map(e => entryItem(e, false)).join('') : emptyState('No entries this month yet.');
}
monthSelect.addEventListener('change', renderDashboard);
initPage(renderDashboard);
renderDashboard();
