// Hearth & Ledger: all household figures for November and October 2026.
// One source of truth. Every page reads from these tables, so the totals
// shown on the Dashboard, Budgets, Transactions, Compare and Insights pages
// can never drift apart. Amounts are whole dollars.

export const MONTHS = {
  nov: {
    label: 'November 2026',
    income: 5850,
    // spent is derived from the transactions below and must equal 4312.
    budgetTotal: 4760,
  },
  oct: {
    label: 'October 2026',
    income: 5800,
    spent: 4521,
    budgetTotal: 4760,
  },
};

// Ten budget categories. budget sums to 4760, spent sums to 4312,
// so 448 of budget is left over. October spent sums to 4521.
export const CATEGORIES = [
  { name: 'Groceries', budget: 760, spent: 742, oct: 785, color: '#2f7d4f' },
  { name: 'Housing', budget: 1450, spent: 1450, oct: 1450, color: '#7a5c3e' },
  { name: 'Utilities', budget: 320, spent: 298, oct: 312, color: '#3e7a8c' },
  { name: 'Transport', budget: 410, spent: 385, oct: 402, color: '#8c6d3e' },
  { name: 'Dining', budget: 380, spent: 412, oct: 468, color: '#c96f4a' },
  { name: 'Entertainment', budget: 240, spent: 265, oct: 301, color: '#7a5fa0' },
  { name: 'Health', budget: 300, spent: 274, oct: 259, color: '#4a8c6d' },
  { name: 'Clothing', budget: 180, spent: 196, oct: 148, color: '#a05f7a' },
  { name: 'Subscriptions', budget: 120, spent: 118, oct: 118, color: '#5f7aa0' },
  { name: 'Misc', budget: 600, spent: 172, oct: 278, color: '#8c8c6d' },
];

// 80 November transactions. Per-category sums match CATEGORIES.spent exactly.
export const TRANSACTIONS = [
  // Groceries: 742 across 15 rows
  { date: '2026-11-02', desc: 'Weekly shop, Green Mart', cat: 'Groceries', amount: 40 },
  { date: '2026-11-03', desc: 'Corner Market, pantry top-up', cat: 'Groceries', amount: 24 },
  { date: '2026-11-05', desc: 'Weekly shop, Green Mart', cat: 'Groceries', amount: 58 },
  { date: '2026-11-07', desc: 'Farmers market vegetables', cat: 'Groceries', amount: 71 },
  { date: '2026-11-09', desc: 'Weekly shop, Green Mart', cat: 'Groceries', amount: 49 },
  { date: '2026-11-12', desc: 'Corner Market, pantry top-up', cat: 'Groceries', amount: 66 },
  { date: '2026-11-14', desc: 'Weekly shop, Green Mart', cat: 'Groceries', amount: 52 },
  { date: '2026-11-16', desc: 'Bulk rice and beans, Costco', cat: 'Groceries', amount: 47 },
  { date: '2026-11-18', desc: 'Weekly shop, Green Mart', cat: 'Groceries', amount: 61 },
  { date: '2026-11-20', desc: 'Bakery and fruit, Corner Market', cat: 'Groceries', amount: 55 },
  { date: '2026-11-22', desc: 'Weekly shop, Green Mart', cat: 'Groceries', amount: 44 },
  { date: '2026-11-24', desc: 'Thanksgiving groceries, Green Mart', cat: 'Groceries', amount: 59 },
  { date: '2026-11-26', desc: 'Corner Market, pantry top-up', cat: 'Groceries', amount: 38 },
  { date: '2026-11-28', desc: 'Weekly shop, Green Mart', cat: 'Groceries', amount: 43 },
  { date: '2026-11-30', desc: 'Milk, eggs and bread, Corner Market', cat: 'Groceries', amount: 35 },
  // Housing: 1450 across 2 rows
  { date: '2026-11-01', desc: 'Rent, November', cat: 'Housing', amount: 1250 },
  { date: '2026-11-03', desc: 'HOA fee', cat: 'Housing', amount: 200 },
  // Utilities: 298 across 5 rows
  { date: '2026-11-06', desc: 'Electric bill, City Power', cat: 'Utilities', amount: 61 },
  { date: '2026-11-09', desc: 'Water bill', cat: 'Utilities', amount: 35 },
  { date: '2026-11-12', desc: 'Natural gas bill', cat: 'Utilities', amount: 82 },
  { date: '2026-11-15', desc: 'Internet bill', cat: 'Utilities', amount: 64 },
  { date: '2026-11-18', desc: 'Trash and recycling', cat: 'Utilities', amount: 56 },
  // Transport: 385 across 10 rows
  { date: '2026-11-02', desc: 'Gas, Shell', cat: 'Transport', amount: 42 },
  { date: '2026-11-04', desc: 'Bus pass top-up', cat: 'Transport', amount: 38 },
  { date: '2026-11-07', desc: 'Gas, Shell', cat: 'Transport', amount: 45 },
  { date: '2026-11-10', desc: 'Parking downtown', cat: 'Transport', amount: 36 },
  { date: '2026-11-13', desc: 'Gas, Shell', cat: 'Transport', amount: 41 },
  { date: '2026-11-16', desc: 'Rideshare to airport', cat: 'Transport', amount: 33 },
  { date: '2026-11-19', desc: 'Gas, Shell', cat: 'Transport', amount: 39 },
  { date: '2026-11-22', desc: 'Car wash', cat: 'Transport', amount: 44 },
  { date: '2026-11-25', desc: 'Gas, Shell', cat: 'Transport', amount: 35 },
  { date: '2026-11-28', desc: 'Parking, mall', cat: 'Transport', amount: 32 },
  // Dining: 412 across 12 rows
  { date: '2026-11-01', desc: "Pizza night, Tony's", cat: 'Dining', amount: 38 },
  { date: '2026-11-03', desc: 'Coffee and bagel, Blue Cup', cat: 'Dining', amount: 29 },
  { date: '2026-11-06', desc: 'Sushi lunch', cat: 'Dining', amount: 44 },
  { date: '2026-11-08', desc: 'Tacos, El Camino', cat: 'Dining', amount: 31 },
  { date: '2026-11-11', desc: 'Coffee and bagel, Blue Cup', cat: 'Dining', amount: 36 },
  { date: '2026-11-13', desc: 'Burger joint', cat: 'Dining', amount: 27 },
  { date: '2026-11-15', desc: 'Family dinner, Olive Garden', cat: 'Dining', amount: 42 },
  { date: '2026-11-18', desc: 'Coffee and bagel, Blue Cup', cat: 'Dining', amount: 33 },
  { date: '2026-11-21', desc: 'Thai takeout', cat: 'Dining', amount: 39 },
  { date: '2026-11-24', desc: 'Sandwich shop lunch', cat: 'Dining', amount: 28 },
  { date: '2026-11-26', desc: 'Coffee and pastry', cat: 'Dining', amount: 35 },
  { date: '2026-11-29', desc: 'Sunday brunch, Maple Cafe', cat: 'Dining', amount: 30 },
  // Entertainment: 265 across 8 rows
  { date: '2026-11-02', desc: 'Movie night, two tickets', cat: 'Entertainment', amount: 42 },
  { date: '2026-11-05', desc: 'Board game night supplies', cat: 'Entertainment', amount: 36 },
  { date: '2026-11-09', desc: 'Movie rental and popcorn', cat: 'Entertainment', amount: 28 },
  { date: '2026-11-14', desc: 'Concert tickets, local band', cat: 'Entertainment', amount: 45 },
  { date: '2026-11-17', desc: 'Arcade evening', cat: 'Entertainment', amount: 31 },
  { date: '2026-11-21', desc: 'Mini golf, family', cat: 'Entertainment', amount: 39 },
  { date: '2026-11-25', desc: 'Bookstore, two novels', cat: 'Entertainment', amount: 24 },
  { date: '2026-11-28', desc: 'Bowling night', cat: 'Entertainment', amount: 20 },
  // Health: 274 across 6 rows
  { date: '2026-11-04', desc: 'Pharmacy, prescriptions', cat: 'Health', amount: 85 },
  { date: '2026-11-07', desc: 'Dentist copay', cat: 'Health', amount: 64 },
  { date: '2026-11-11', desc: 'Gym membership', cat: 'Health', amount: 48 },
  { date: '2026-11-16', desc: 'Vitamins and first aid', cat: 'Health', amount: 32 },
  { date: '2026-11-22', desc: 'Eye drops and bandages', cat: 'Health', amount: 25 },
  { date: '2026-11-27', desc: 'Flu shot copay', cat: 'Health', amount: 20 },
  // Clothing: 196 across 5 rows
  { date: '2026-11-03', desc: 'Winter jacket, thrift store', cat: 'Clothing', amount: 72 },
  { date: '2026-11-10', desc: 'Kids shoes, Target', cat: 'Clothing', amount: 58 },
  { date: '2026-11-15', desc: 'Work shirts, two pack', cat: 'Clothing', amount: 31 },
  { date: '2026-11-21', desc: 'Socks and underwear', cat: 'Clothing', amount: 20 },
  { date: '2026-11-26', desc: 'Scarf and gloves', cat: 'Clothing', amount: 15 },
  // Subscriptions: 118 across 8 rows
  { date: '2026-11-01', desc: 'Music streaming', cat: 'Subscriptions', amount: 16 },
  { date: '2026-11-02', desc: 'Video streaming', cat: 'Subscriptions', amount: 13 },
  { date: '2026-11-05', desc: 'Cloud storage', cat: 'Subscriptions', amount: 11 },
  { date: '2026-11-08', desc: 'News subscription', cat: 'Subscriptions', amount: 15 },
  { date: '2026-11-12', desc: 'Meal planner app', cat: 'Subscriptions', amount: 22 },
  { date: '2026-11-15', desc: 'Video streaming 2', cat: 'Subscriptions', amount: 18 },
  { date: '2026-11-19', desc: 'Podcast premium', cat: 'Subscriptions', amount: 12 },
  { date: '2026-11-24', desc: 'Fitness app', cat: 'Subscriptions', amount: 11 },
  // Misc: 172 across 9 rows
  { date: '2026-11-02', desc: 'Gift wrap and cards', cat: 'Misc', amount: 15 },
  { date: '2026-11-06', desc: 'Pet food', cat: 'Misc', amount: 13 },
  { date: '2026-11-09', desc: 'Hardware store, light bulbs', cat: 'Misc', amount: 24 },
  { date: '2026-11-13', desc: 'School fundraiser', cat: 'Misc', amount: 19 },
  { date: '2026-11-17', desc: 'Pet vet check, copay', cat: 'Misc', amount: 26 },
  { date: '2026-11-20', desc: 'Gift for neighbor', cat: 'Misc', amount: 21 },
  { date: '2026-11-23', desc: 'Stationery and stamps', cat: 'Misc', amount: 18 },
  { date: '2026-11-26', desc: 'Donation, food bank', cat: 'Misc', amount: 20 },
  { date: '2026-11-29', desc: 'Umbrella and batteries', cat: 'Misc', amount: 16 },
];

// Twelve scheduled bills. Paid ones total 1611, unpaid 638, whole month 2249.
export const BILLS = [
  { name: 'Rent', amount: 1250, due: '2026-11-01', status: 'paid' },
  { name: 'Electric', amount: 96, due: '2026-11-08', status: 'paid' },
  { name: 'Trash and recycling', amount: 28, due: '2026-11-10', status: 'paid' },
  { name: 'Water', amount: 82, due: '2026-11-12', status: 'paid' },
  { name: 'Natural gas', amount: 64, due: '2026-11-14', status: 'paid' },
  { name: 'Internet', amount: 56, due: '2026-11-15', status: 'paid' },
  { name: 'Car insurance', amount: 142, due: '2026-11-18', status: 'unpaid' },
  { name: 'Phone', amount: 68, due: '2026-11-20', status: 'unpaid' },
  { name: 'Gym', amount: 35, due: '2026-11-22', status: 'paid' },
  { name: 'Streaming bundle', amount: 22, due: '2026-11-25', status: 'unpaid' },
  { name: 'Car payment', amount: 310, due: '2026-11-28', status: 'unpaid' },
  { name: 'Home insurance', amount: 96, due: '2026-11-30', status: 'unpaid' },
];

// Five savings goals. Saved amounts sum to 8940, exactly the savings
// account balance on the Accounts page. Months left are computed from
// the monthly contribution, rounded up.
export const GOALS = [
  { name: 'Emergency fund', target: 6000, saved: 3200, monthly: 300, note: 'Three months of essential bills, kept in savings.' },
  { name: 'Family vacation', target: 2400, saved: 1850, monthly: 150, note: 'A week at the lake next summer, cabin and fuel included.' },
  { name: 'House down payment', target: 40000, saved: 2300, monthly: 500, note: 'Slow and steady: every spare dollar goes here first.' },
  { name: 'Replace the car', target: 15000, saved: 900, monthly: 250, note: 'The old sedan has 180,000 miles; its replacement fund grows monthly.' },
  { name: 'Education fund', target: 8000, saved: 690, monthly: 200, note: 'College savings for the kids, a little each payday.' },
];

// Accounts. Net worth is 2140 + 8940 - 1260 + 180 = 10000, which is also
// the closing balance of the Cash Flow page.
export const ACCOUNTS = [
  { name: 'Everyday checking', kind: 'Checking', balance: 2140, note: 'Paychecks land here; bills and groceries leave from here.' },
  { name: 'Rainy day savings', kind: 'Savings', balance: 8940, note: 'Holds every goal fund; see the Goals page for the split.' },
  { name: 'Family credit card', kind: 'Credit card', balance: -1260, note: 'Paid in full each month; the balance is November spending not yet settled.' },
  { name: 'Cash jar', kind: 'Cash', balance: 180, note: 'Pocket money and the kids’ allowances, counted every Sunday.' },
];

// Paychecks: two of 2925, on Nov 6 and Nov 20, make the 5850 income.
export const PAYCHECKS = [
  { date: '2026-11-06', amount: 2925, label: 'Paycheck 1' },
  { date: '2026-11-20', amount: 2925, label: 'Paycheck 2' },
];

// ---- Derived totals: computed, never typed twice. ----
export function sum(list) {
  return list.reduce((total, item) => total + item.amount, 0);
}

export const NOV_SPENT = sum(TRANSACTIONS); // 4312
export const NOV_REMAINING = MONTHS.nov.income - NOV_SPENT; // 1538
export const NOV_SAVINGS_RATE = (NOV_REMAINING / MONTHS.nov.income) * 100; // 26.3
export const OCT_REMAINING = MONTHS.oct.income - MONTHS.oct.spent; // 1279
export const OCT_SAVINGS_RATE = (OCT_REMAINING / MONTHS.oct.income) * 100; // 22.1
export const BUDGET_SPENT = sum(CATEGORIES.map((c) => ({ amount: c.spent }))); // 4312
export const BUDGET_LEFT = MONTHS.nov.budgetTotal - BUDGET_SPENT; // 448
export const BILLS_TOTAL = sum(BILLS); // 2249
export const NET_WORTH = sum(ACCOUNTS.map((a) => ({ amount: a.balance }))); // 10000
export const GOALS_SAVED = sum(GOALS.map((g) => ({ amount: g.saved }))); // 8940

export function money(n) {
  const sign = n < 0 ? '-' : '';
  return sign + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');
}

export function pct(n, decimals = 1) {
  return n.toFixed(decimals) + '%';
}

// Weeks of November: W1 Nov 1-7, W2 Nov 8-14, W3 Nov 15-21, W4 Nov 22-30.
export const WEEKS = [
  { label: 'Week 1 · Nov 1-7', start: '2026-11-01', end: '2026-11-07' },
  { label: 'Week 2 · Nov 8-14', start: '2026-11-08', end: '2026-11-14' },
  { label: 'Week 3 · Nov 15-21', start: '2026-11-15', end: '2026-11-21' },
  { label: 'Week 4 · Nov 22-30', start: '2026-11-22', end: '2026-11-30' },
];

export function weeklyCashFlow() {
  // Opening balance Nov 1: 8462, so the last week closes at 10000,
  // the same net worth the Accounts page shows.
  let balance = 8462;
  return WEEKS.map((week) => {
    const out = TRANSACTIONS.filter((t) => t.date >= week.start && t.date <= week.end)
      .reduce((total, t) => total + t.amount, 0);
    const inflow = PAYCHECKS.filter((p) => p.date >= week.start && p.date <= week.end)
      .reduce((total, p) => total + p.amount, 0);
    balance = balance + inflow - out;
    return { ...week, in: inflow, out, balance };
  });
}
