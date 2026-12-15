// Categories and sample data
const CATEGORIES = [
  {id:'food', label:'Food', color:'#D9482B'}, {id:'transport', label:'Transport', color:'#2F7DE1'},
  {id:'education', label:'Education', color:'#7A4DE0'}, {id:'bills', label:'Bills', color:'#E9A81E'},
  {id:'shopping', label:'Shopping', color:'#CF3F95'}, {id:'health', label:'Health', color:'#1F9D78'},
  {id:'fun', label:'Entertainment', color:'#0FA3B1'}, {id:'other', label:'Other', color:'#6B7A90'}
];
const INCOME_CATEGORY = {id:'income', label:'Income', color:'#1F9D78'};
const categoryById = id => id === 'income' ? INCOME_CATEGORY : CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];

// Six months of sample entries ending in the current month, plus a budget for each month
function buildSampleData() {
  const now = new Date(), entries = [], budgets = {};
  const plan = [
    ['income','Monthly allowance','income',15000,1], ['income','Part-time tuition','income',6000,3],
    ['expense','Groceries','food',2400,2], ['expense','Metro rail card','transport',800,4],
    ['expense','Internet bill','bills',700,5], ['expense','Course books','education',1800,7],
    ['expense','Lunch with friends','food',650,9], ['expense','New headphones','shopping',2200,11],
    ['expense','Pharmacy','health',450,13], ['expense','Movie night','fun',600,14]
  ];
  for (let back = 0; back < 6; back++) {
    const key = shiftMonth(monthKey(now), -back), cap = back === 0 ? now.getDate() : daysInMonth(key);
    const factor = 0.8 + ((back * 3) % 5) * 0.1;
    budgets[key] = 11000;
    plan.forEach(([type, description, category, amount, day], i) => {
      if (day > cap) return;
      const value = type === 'income' ? amount : Math.round(amount * factor / 50) * 50;
      entries.push({id: `sample-${key}-${i}`, type, description, category, amount: value, date: `${key}-${pad(day)}`, note: ''});
    });
  }
  return {entries, budgets};
}
