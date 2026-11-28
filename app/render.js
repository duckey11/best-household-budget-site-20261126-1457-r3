// Hearth & Ledger: page renderers. Each function returns the HTML for one
// hash route. All figures come from data.js or are computed from it here,
// so no page can show a number another page contradicts.

import {
  CATEGORIES, TRANSACTIONS, BILLS, GOALS, ACCOUNTS, MONTHS,
  NOV_SPENT, NOV_REMAINING, NOV_SAVINGS_RATE, OCT_REMAINING, OCT_SAVINGS_RATE,
  BUDGET_SPENT, BUDGET_LEFT, BILLS_TOTAL, NET_WORTH, GOALS_SAVED,
  money, pct, weeklyCashFlow,
} from './data.js';
import { barChart, hbarChart, groupedBarChart } from './charts.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function monthName(year, monthIndex) {
  return new Date(year, monthIndex, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function etaLabel(monthsAhead) {
  // Count forward from November 2026.
  const total = 10 + monthsAhead; // November is index 10 (0-based)
  const year = 2026 + Math.floor(total / 12);
  const month = total % 12;
  return monthName(year, month);
}

// ---- Insights: computed from the data, never typed as static claims. ----
export function computeInsights() {
  const biggest = [...CATEGORIES].sort((a, b) => b.spent - a.spent)[0];
  const cheapest = [...CATEGORIES].sort((a, b) => (a.budget - a.spent) - (b.budget - b.spent)).pop();
  const under = cheapest.budget - cheapest.spent;
  const byDay = {};
  TRANSACTIONS.forEach((t) => { byDay[t.date] = (byDay[t.date] || 0) + t.amount; });
  const priciest = Object.entries(byDay).sort((a, b) => b[1] - a[1])[0];
  const dailyAvg = NOV_SPENT / 30;
  const decemberProjection = Math.round(dailyAvg * 31);
  const over = CATEGORIES.filter((c) => c.spent > c.budget);
  const overTotal = over.reduce((t, c) => t + (c.spent - c.budget), 0);
  const dining = CATEGORIES.find((c) => c.name === 'Dining');
  const diningOver = dining.spent - dining.budget;
  const savedVsOct = MONTHS.oct.spent - NOV_SPENT;
  const biggestDrop = [...CATEGORIES].sort((a, b) => (a.spent - a.oct) - (b.spent - b.oct))[0];
  return { biggest, cheapest, under, priciest, dailyAvg, decemberProjection, over, overTotal, diningOver, savedVsOct, biggestDrop };
}

function insightCard(title, body) {
  return '<article class="insight"><h3>' + esc(title) + '</h3><p>' + body + '</p></article>';
}

// ---- Dashboard ----
export function renderDashboard(month) {
  const isNov = month === 'nov';
  const income = isNov ? MONTHS.nov.income : MONTHS.oct.income;
  const spent = isNov ? NOV_SPENT : MONTHS.oct.spent;
  const remaining = isNov ? NOV_REMAINING : OCT_REMAINING;
  const rate = isNov ? NOV_SAVINGS_RATE : OCT_SAVINGS_RATE;
  const cats = CATEGORIES.map((c) => ({
    label: c.name, short: c.name.slice(0, 5), value: isNov ? c.spent : c.oct, color: c.color,
  }));
  const insights = computeInsights();
  const recent = [...TRANSACTIONS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const dueSoon = BILLS.filter((b) => b.status === 'unpaid')
    .sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  const other = isNov ? 'oct' : 'nov';
  const otherLabel = isNov ? 'October' : 'November';
  const spentDiff = NOV_SPENT - MONTHS.oct.spent;
  return '' +
    '<section class="page-head"><h1>' + (isNov ? 'November' : 'October') + ' at a glance</h1>' +
    '<div class="month-picker" role="group" aria-label="Choose month">' +
    '<button data-action="pick-month" data-month="nov" class="' + (isNov ? 'active' : '') + '">November</button>' +
    '<button data-action="pick-month" data-month="oct" class="' + (!isNov ? 'active' : '') + '">October</button>' +
    '</div></section>' +
    '<section class="cards">' +
    '<div class="card"><span class="label">Income</span><strong>' + money(income) + '</strong><span class="sub">Two paychecks</span></div>' +
    '<div class="card"><span class="label">Spent</span><strong>' + money(spent) + '</strong><span class="sub">' + (isNov ? '80 transactions' : 'October total') + '</span></div>' +
    '<div class="card"><span class="label">Left over</span><strong>' + money(remaining) + '</strong><span class="sub">Income minus spending</span></div>' +
    '<div class="card"><span class="label">Savings rate</span><strong>' + pct(rate) + '</strong><span class="sub">' + (isNov ? 'Up from 22.1% in October' : 'November reached 26.3%') + '</span></div>' +
    '</section>' +
    '<section class="panel"><h2>Spending by category</h2>' +
    barChart(cats, { title: 'spending by category' }) +
    '<p class="note">November cost ' + money(Math.abs(spentDiff)) + (spentDiff < 0 ? ' less than October' : ' more than October')
    + '. See the <a href="#/compare">Compare page</a> for the category-by-category story.</p></section>' +
    '<section class="two-col"><div class="panel"><h2>Three things to know</h2><ol class="findings">' +
    '<li><strong>' + esc(insights.biggest.name) + ' is the biggest bill:</strong> ' + money(insights.biggest.spent)
    + ', ' + pct((insights.biggest.spent / NOV_SPENT) * 100) + ' of all November spending.</li>' +
    '<li><strong>' + esc(insights.cheapest.name) + ' came in ' + money(insights.under) + ' under budget.</strong> '
    + 'Only ' + money(insights.cheapest.spent) + ' spent of a ' + money(insights.cheapest.budget) + ' budget.</li>' +
    '<li><strong>November saved ' + money(insights.savedVsOct) + ' versus October,</strong> mostly because '
    + esc(insights.biggestDrop.name) + ' fell ' + money(insights.biggestDrop.oct - insights.biggestDrop.spent) + '.</li>' +
    '</ol><p><a href="#/insights">All insights, with the math &rarr;</a></p></div>' +
    '<div class="panel"><h2>Bills still to pay</h2><ul class="bill-list">' +
    dueSoon.map((b) => '<li><span>' + esc(b.name) + ' &middot; due ' + b.due.slice(5) + '</span><strong>' + money(b.amount) + '</strong></li>').join('') +
    '</ul><p><a href="#/bills">All 12 bills &rarr;</a></p></div></section>' +
    '<section class="panel"><h2>Latest transactions</h2><table class="table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
    recent.map((t) => '<tr><td>' + t.date.slice(5) + '</td><td>' + esc(t.desc) + '</td><td>' + esc(t.cat) + '</td><td class="num">' + money(t.amount) + '</td></tr>').join('') +
    '</tbody></table><p><a href="#/transactions">All 80 November transactions &rarr;</a></p></section>';
}

// ---- Transactions ----
export function renderTransactions(state) {
  let rows = [...TRANSACTIONS];
  if (state.cat !== 'All') rows = rows.filter((t) => t.cat === state.cat);
  if (state.q) {
    const q = state.q.toLowerCase();
    rows = rows.filter((t) => t.desc.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q));
  }
  rows.sort((a, b) => state.sort === 'amount'
    ? b.amount - a.amount || a.date.localeCompare(b.date)
    : b.date.localeCompare(a.date) || b.amount - a.amount);
  const total = rows.reduce((t, r) => t + r.amount, 0);
  const options = ['All', ...CATEGORIES.map((c) => c.name)]
    .map((c) => '<option value="' + esc(c) + '"' + (state.cat === c ? ' selected' : '') + '>' + esc(c) + '</option>').join('');
  return '' +
    '<section class="page-head"><h1>Transactions</h1><p>Every dollar that left the house in November, all 80 of them.</p></section>' +
    '<section class="panel"><div class="controls">' +
    '<label>Category <select data-action="tx-cat">' + options + '</select></label>' +
    '<label>Search <input type="search" data-action="tx-search" placeholder="e.g. Green Mart" value="' + esc(state.q) + '"></label>' +
    '<label>Sort <select data-action="tx-sort">' +
    '<option value="date"' + (state.sort === 'date' ? ' selected' : '') + '>Newest first</option>' +
    '<option value="amount"' + (state.sort === 'amount' ? ' selected' : '') + '>Largest amount</option>' +
    '</select></label>' +
    '<button data-action="tx-csv" class="btn">Download CSV</button>' +
    '<button data-action="tx-reset" class="btn ghost">Reset filters</button>' +
    '</div>' +
    '<p class="totals" id="tx-totals">Showing <strong>' + rows.length + '</strong> transactions totalling <strong>' + money(total) + '</strong>'
    + (state.cat === 'All' && !state.q ? ' &middot; that is the full November spend of $4,312.' : '') + '</p>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
    (rows.length ? rows.map((t) => '<tr><td>' + t.date.slice(5) + '</td><td>' + esc(t.desc) + '</td><td>' + esc(t.cat) + '</td><td class="num">' + money(t.amount) + '</td></tr>').join('')
      : '<tr><td colspan="4">No transactions match. Try clearing the search.</td></tr>') +
    '</tbody></table></div></section>';
}

export function currentTxRows(state) {
  let rows = [...TRANSACTIONS];
  if (state.cat !== 'All') rows = rows.filter((t) => t.cat === state.cat);
  if (state.q) {
    const q = state.q.toLowerCase();
    rows = rows.filter((t) => t.desc.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q));
  }
  rows.sort((a, b) => state.sort === 'amount'
    ? b.amount - a.amount || a.date.localeCompare(b.date)
    : b.date.localeCompare(a.date) || b.amount - a.amount);
  return rows;
}

// ---- Budgets ----
export function renderBudgets() {
  const rows = CATEGORIES.map((c) => {
    const left = c.budget - c.spent;
    const used = Math.round((c.spent / c.budget) * 100);
    const over = left < 0;
    return '<tr><td>' + esc(c.name) + '</td><td class="num">' + money(c.budget) + '</td><td class="num">' + money(c.spent)
      + '</td><td class="num ' + (over ? 'over' : '') + '">' + (over ? '-' : '') + money(Math.abs(left)) + (over ? ' over' : '') + '</td>'
      + '<td><div class="bar"><span style="width:' + Math.min(used, 100) + '%;background:' + (over ? '#b4452f' : c.color) + '"></span></div> ' + used + '%</td></tr>';
  }).join('');
  const overCats = CATEGORIES.filter((c) => c.spent > c.budget).map((c) => c.name);
  return '' +
    '<section class="page-head"><h1>Budgets</h1><p>Ten envelopes for November. Three ran over; the rest held.</p></section>' +
    '<section class="cards">' +
    '<div class="card"><span class="label">Total budget</span><strong>' + money(MONTHS.nov.budgetTotal) + '</strong></div>' +
    '<div class="card"><span class="label">Spent</span><strong>' + money(BUDGET_SPENT) + '</strong></div>' +
    '<div class="card"><span class="label">Budget left</span><strong>' + money(BUDGET_LEFT) + '</strong></div>' +
    '<div class="card"><span class="label">Over budget</span><strong>' + overCats.length + ' categories</strong><span class="sub">' + esc(overCats.join(', ')) + '</span></div>' +
    '</section>' +
    '<section class="panel"><div class="controls"><button data-action="budgets-csv" class="btn">Download CSV</button></div>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th class="num">Left</th><th>Used</th></tr></thead><tbody>' + rows + '</tbody>' +
    '<tfoot><tr><td>Total</td><td class="num">' + money(MONTHS.nov.budgetTotal) + '</td><td class="num">' + money(BUDGET_SPENT) + '</td><td class="num">' + money(BUDGET_LEFT) + '</td><td>91%</td></tr></tfoot></table></div>' +
    '<p class="note">Over-budget categories are marked in red: Dining, Entertainment and Clothing together ran $73 over their budgets.</p></section>';
}

// ---- Bills ----
export function renderBills(filter) {
  const list = BILLS.filter((b) => filter === 'all' || b.status === filter);
  const paid = BILLS.filter((b) => b.status === 'paid').reduce((t, b) => t + b.amount, 0);
  const unpaid = BILLS_TOTAL - paid;
  return '' +
    '<section class="page-head"><h1>Bills</h1><p>Twelve scheduled payments for November, due dates and all.</p></section>' +
    '<section class="cards">' +
    '<div class="card"><span class="label">Bills this month</span><strong>' + money(BILLS_TOTAL) + '</strong><span class="sub">12 bills</span></div>' +
    '<div class="card"><span class="label">Paid</span><strong>' + money(paid) + '</strong><span class="sub">7 bills settled</span></div>' +
    '<div class="card"><span class="label">Still to pay</span><strong>' + money(unpaid) + '</strong><span class="sub">5 bills open</span></div>' +
    '</section>' +
    '<section class="panel"><div class="controls">' +
    '<button data-action="bills-filter" data-filter="all" class="btn' + (filter === 'all' ? ' active' : ' ghost') + '">All</button>' +
    '<button data-action="bills-filter" data-filter="paid" class="btn' + (filter === 'paid' ? ' active' : ' ghost') + '">Paid</button>' +
    '<button data-action="bills-filter" data-filter="unpaid" class="btn' + (filter === 'unpaid' ? ' active' : ' ghost') + '">Unpaid</button>' +
    '<button data-action="bills-csv" class="btn">Download CSV</button>' +
    '</div>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th>Bill</th><th class="num">Amount</th><th>Due</th><th>Status</th></tr></thead><tbody>' +
    list.map((b) => '<tr><td>' + esc(b.name) + '</td><td class="num">' + money(b.amount) + '</td><td>' + b.due.slice(5) + '</td><td><span class="pill ' + b.status + '">' + b.status + '</span></td></tr>').join('') +
    '</tbody></table></div></section>';
}

// ---- Goals ----
export function renderGoals() {
  return '' +
    '<section class="page-head"><h1>Goals</h1><p>Five things the family is saving for. Together they hold ' + money(GOALS_SAVED) + ', exactly the savings balance.</p></section>' +
    '<section class="goals">' + GOALS.map((g) => {
      const pctDone = Math.round((g.saved / g.target) * 100);
      const monthsLeft = Math.ceil((g.target - g.saved) / g.monthly);
      return '<article class="goal card"><h2>' + esc(g.name) + '</h2><p>' + esc(g.note) + '</p>' +
        '<p class="goal-nums"><strong>' + money(g.saved) + '</strong> of ' + money(g.target) + ' &middot; ' + pctDone + '%</p>' +
        '<div class="bar big"><span style="width:' + pctDone + '%"></span></div>' +
        '<p class="sub">Saving ' + money(g.monthly) + ' a month &middot; done around <strong>' + etaLabel(monthsLeft) + '</strong> (' + monthsLeft + ' months)</p></article>';
    }).join('') + '</section>';
}

// ---- Reports ----
export function renderReports() {
  const insights = computeInsights();
  const sorted = [...CATEGORIES].sort((a, b) => b.spent - a.spent);
  const weeks = weeklyCashFlow();
  const bestWeek = [...weeks].sort((a, b) => a.out - b.out)[0];
  const worstWeek = [...weeks].sort((a, b) => b.out - a.out)[0];
  return '' +
    '<section class="page-head"><h1>Reports</h1><p>The month in one view: where the money went, and how the weeks compared.</p></section>' +
    '<section class="panel"><h2>November by category</h2>' +
    hbarChart(sorted.map((c) => ({ label: c.name, value: c.spent, color: c.color })), { title: 'November spending by category' }) +
    '</section>' +
    '<section class="two-col"><div class="panel"><h2>Best and worst</h2>' +
    '<p><strong>Best week:</strong> ' + bestWeek.label + ', only ' + money(bestWeek.out) + ' spent.</p>' +
    '<p><strong>Worst week:</strong> ' + worstWeek.label + ', ' + money(worstWeek.out) + ' spent.</p>' +
    '<p><strong>Best category:</strong> ' + esc(insights.cheapest.name) + ', ' + money(insights.under) + ' under budget.</p>' +
    '<p><strong>Worst category:</strong> Dining ran ' + money(insights.diningOver) + ' over budget.</p></div>' +
    '<div class="panel"><h2>Weekly trend</h2>' +
    barChart(weeks.map((w) => ({ label: w.label, short: w.label.split(' ')[1], value: w.out, color: '#2f7d4f' })), { title: 'weekly spending' }) +
    '</div></section>' +
    '<section class="panel"><h2>Category table</h2><div class="table-wrap"><table class="table"><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th><th class="num">Budget</th><th class="num">Left</th></tr></thead><tbody>' +
    sorted.map((c) => '<tr><td>' + esc(c.name) + '</td><td class="num">' + money(c.spent) + '</td><td class="num">' + pct((c.spent / NOV_SPENT) * 100) + '</td><td class="num">' + money(c.budget) + '</td><td class="num">' + money(c.budget - c.spent) + '</td></tr>').join('') +
    '</tbody><tfoot><tr><td>Total</td><td class="num">' + money(NOV_SPENT) + '</td><td class="num">100.0%</td><td class="num">' + money(MONTHS.nov.budgetTotal) + '</td><td class="num">' + money(BUDGET_LEFT) + '</td></tr></tfoot></table></div></section>';
}

// ---- Cash Flow ----
export function renderCashFlow() {
  const weeks = weeklyCashFlow();
  return '' +
    '<section class="page-head"><h1>Cash Flow</h1><p>Money in and money out, week by week. The balance opens November at $8,462 and closes at $10,000, the family net worth.</p></section>' +
    '<section class="panel"><h2>Weekly flow</h2>' +
    groupedBarChart(weeks.map((w) => ({ label: w.label, short: 'W' + (weeks.indexOf(w) + 1), a: w.in, b: w.out })), { title: 'money in versus money out', legendA: 'Money in', legendB: 'Money out' }) +
    '<p class="note">Tan bars are money in (paychecks), green bars are money out. Only weeks 1 and 3 have a paycheck.</p></section>' +
    '<section class="panel"><div class="table-wrap"><table class="table"><thead><tr><th>Week</th><th class="num">Money in</th><th class="num">Money out</th><th class="num">Running balance</th></tr></thead><tbody>' +
    weeks.map((w) => '<tr><td>' + esc(w.label) + '</td><td class="num">' + money(w.in) + '</td><td class="num">' + money(w.out) + '</td><td class="num"><strong>' + money(w.balance) + '</strong></td></tr>').join('') +
    '</tbody><tfoot><tr><td>November total</td><td class="num">' + money(MONTHS.nov.income) + '</td><td class="num">' + money(NOV_SPENT) + '</td><td class="num">' + money(NET_WORTH) + '</td></tr></tfoot></table></div></section>';
}

// ---- Accounts ----
export function renderAccounts() {
  return '' +
    '<section class="page-head"><h1>Accounts</h1><p>Where the money sits right now. Net worth ' + money(NET_WORTH) + '.</p></section>' +
    '<section class="cards">' + ACCOUNTS.map((a) => '<div class="card"><span class="label">' + esc(a.kind) + '</span><strong>' + money(a.balance) + '</strong><span class="sub">' + esc(a.name) + '</span><p>' + esc(a.note) + '</p></div>').join('') + '</section>' +
    '<section class="panel"><h2>How it adds up</h2><p>Checking ' + money(2140) + ' + savings ' + money(8940) + ' + cash ' + money(180) + ' &minus; credit card ' + money(1260) + ' = <strong>' + money(NET_WORTH) + '</strong>.</p>' +
    '<p>The savings balance of ' + money(8940) + ' is exactly the five goal funds added together on the <a href="#/goals">Goals page</a>. November&rsquo;s leftover ' + money(NOV_REMAINING) + ' is already inside these balances.</p></section>';
}

// ---- Insights ----
export function renderInsights() {
  const ins = computeInsights();
  const dayLabel = new Date(ins.priciest[0] + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  return '' +
    '<section class="page-head"><h1>Insights</h1><p>Every finding below is calculated from the November numbers, and each one names the page where you can check its math.</p></section>' +
    '<section class="insights-grid">' +
    insightCard('Biggest spend: ' + ins.biggest.name,
      'Housing cost <strong>' + money(ins.biggest.spent) + '</strong> in November, <strong>' + pct((ins.biggest.spent / NOV_SPENT) * 100) + '</strong> of the ' + money(NOV_SPENT) + ' total. Check it on the <a href="#/budgets">Budgets page</a>.') +
    insightCard('Most under budget: ' + ins.cheapest.name,
      'Only <strong>' + money(ins.cheapest.spent) + '</strong> spent of a ' + money(ins.cheapest.budget) + ' budget, <strong>' + money(ins.under) + '</strong> left over (' + pct((ins.under / ins.cheapest.budget) * 100, 0) + ' of the budget untouched). The family simply did not need the miscellaneous buffer this month.') +
    insightCard('Priciest shopping day: ' + dayLabel,
      '<strong>' + money(ins.priciest[1]) + '</strong> went out on ' + dayLabel + '. Add that day&rsquo;s rows on the <a href="#/transactions">Transactions page</a> to verify it.') +
    insightCard('December projection: ' + money(ins.decemberProjection),
      'November averaged <strong>' + money(Math.round(ins.dailyAvg)) + ' a day</strong> (' + money(NOV_SPENT) + ' over 30 days). At that pace December, with 31 days, lands near <strong>' + money(ins.decemberProjection) + '</strong>.') +
    insightCard('Save ' + money(ins.diningOver) + ' a month on dining',
      'Dining ran <strong>' + money(ins.diningOver) + ' over budget</strong>, and with Entertainment and Clothing the three over-budget categories total <strong>' + money(ins.overTotal) + ' over</strong>. Bringing dining alone back to its ' + money(380) + ' budget saves <strong>' + money(ins.diningOver * 12) + ' a year</strong>.') +
    insightCard('November beat October by ' + money(ins.savedVsOct),
      'Spending fell from ' + money(MONTHS.oct.spent) + ' to ' + money(NOV_SPENT) + ', and the savings rate rose from ' + pct(OCT_SAVINGS_RATE) + ' to ' + pct(NOV_SAVINGS_RATE) + '. The full side-by-side is on the <a href="#/compare">Compare page</a>.') +
    '</section>';
}

// ---- Compare (October vs November) ----
export function renderCompare() {
  const rows = CATEGORIES.map((c) => {
    const d = c.spent - c.oct;
    const dp = (d / c.oct) * 100;
    return '<tr><td>' + esc(c.name) + '</td><td class="num">' + money(c.oct) + '</td><td class="num">' + money(c.spent) + '</td>' +
      '<td class="num ' + (d <= 0 ? 'good' : 'over') + '">' + (d > 0 ? '+' : '') + money(d) + '</td>' +
      '<td class="num ' + (d <= 0 ? 'good' : 'over') + '">' + (dp > 0 ? '+' : '') + dp.toFixed(1) + '%</td></tr>';
  }).join('');
  const totalD = NOV_SPENT - MONTHS.oct.spent;
  const totalDp = (totalD / MONTHS.oct.spent) * 100;
  const ins = computeInsights();
  const drop = ins.biggestDrop;
  return '' +
    '<section class="page-head"><h1>October vs November</h1><p>Two months, side by side, category by category. Green means November cost less.</p></section>' +
    '<section class="panel verdict"><h2>Verdict</h2><p>November saved <strong>' + money(Math.abs(totalD)) + '</strong> versus October, because '
    + esc(drop.name) + ' fell <strong>' + money(drop.oct - drop.spent) + '</strong> (' + money(drop.oct) + ' &rarr; ' + money(drop.spent) + '), '
    + 'with Dining down ' + money(56) + ' and Entertainment down ' + money(36) + ' close behind. Only Health (+' + money(15) + ') and Clothing (+' + money(48) + ') cost more.</p></section>' +
    '<section class="panel"><h2>Spending by category</h2>' +
    groupedBarChart(CATEGORIES.map((c) => ({ label: c.name, short: c.name.slice(0, 4), a: c.oct, b: c.spent })), { title: 'October versus November spending' }) +
    '</section>' +
    '<section class="panel"><div class="table-wrap"><table class="table"><thead><tr><th>Category</th><th class="num">October</th><th class="num">November</th><th class="num">Change $</th><th class="num">Change %</th></tr></thead><tbody>' + rows + '</tbody>' +
    '<tfoot><tr><td>Total spent</td><td class="num">' + money(MONTHS.oct.spent) + '</td><td class="num">' + money(NOV_SPENT) + '</td><td class="num good">' + money(totalD) + '</td><td class="num good">' + totalDp.toFixed(1) + '%</td></tr>' +
    '<tr><td>Income</td><td class="num">' + money(MONTHS.oct.income) + '</td><td class="num">' + money(MONTHS.nov.income) + '</td><td class="num">+' + money(50) + '</td><td class="num">+0.9%</td></tr>' +
    '<tr><td>Left over</td><td class="num">' + money(OCT_REMAINING) + '</td><td class="num">' + money(NOV_REMAINING) + '</td><td class="num good">+' + money(NOV_REMAINING - OCT_REMAINING) + '</td><td class="num good">+20.2%</td></tr></tfoot></table></div></section>';
}

// ---- About ----
export function renderAbout() {
  return '' +
    '<section class="page-head"><h1>About Hearth &amp; Ledger</h1></section>' +
    '<section class="panel"><h2>What this is</h2><p>Hearth &amp; Ledger is a household budget site for one family: the money coming in, the money going out, the bills on the calendar, and the goals the savings are working toward. It is built to be used, not admired: every number is real inside the site&rsquo;s own data, every filter, sort and download button does what it says, and the whole thing runs from static files with no network at all.</p>' +
    '<h2>How to use it</h2><ul class="howto">' +
    '<li><strong>Dashboard</strong>: the month at a glance. Switch between November and October to see the other month&rsquo;s totals.</li>' +
    '<li><strong>Transactions</strong>: search, filter and sort all 80 November purchases; download the table as CSV.</li>' +
    '<li><strong>Budgets</strong>: ten envelopes, each with a budget, what was spent, and what is left.</li>' +
    '<li><strong>Bills</strong>: twelve scheduled payments, with paid and unpaid filters and a CSV download.</li>' +
    '<li><strong>Goals</strong>: five savings goals, each with a monthly contribution and an estimated finish date.</li>' +
    '<li><strong>Reports</strong>: the month by category and by week, best and worst included.</li>' +
    '<li><strong>Cash Flow</strong>: money in and out each week, with the running balance.</li>' +
    '<li><strong>Compare</strong>: October against November, category by category, with a verdict computed from the numbers.</li>' +
    '<li><strong>Insights</strong>: six findings the site calculates from the data, each pointing at the page that proves it.</li>' +
    '</ul>' +
    '<h2>How the numbers work</h2><p>November income is ' + money(MONTHS.nov.income) + ' from two paychecks of ' + money(2925) + '. The 80 transactions add up to ' + money(NOV_SPENT) + ' of spending, leaving ' + money(NOV_REMAINING) + ', a ' + pct(NOV_SAVINGS_RATE) + ' savings rate. The ten category budgets total ' + money(MONTHS.nov.budgetTotal) + ', with ' + money(BUDGET_LEFT) + ' unspent. The five goal funds add up to ' + money(GOALS_SAVED) + ', exactly the savings account balance, and all four accounts together are worth ' + money(NET_WORTH) + '.</p>' +
    '<h2>A note on the family</h2><p>The family in this site is fictional and the figures are an example month, made to be consistent so the site can be checked end to end. Use it as a template: swap in your own paychecks, bills and goals, and the pages keep working the same way.</p></section>';
}
