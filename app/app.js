// Hearth & Ledger: router and wiring. Hash routes, one page per section.
// All clicks are handled by delegation on #app, so a page re-render never
// leaves a dead button behind.

import { CATEGORIES, BILLS, money } from './data.js';
import {
  renderDashboard, renderTransactions, currentTxRows, renderBudgets,
  renderBills, renderGoals, renderReports, renderCashFlow, renderAccounts,
  renderInsights, renderCompare, renderAbout,
} from './render.js';
import { downloadCSV } from './csv.js';

const NAV = [
  ['dashboard', 'Dashboard'], ['transactions', 'Transactions'], ['budgets', 'Budgets'],
  ['bills', 'Bills'], ['goals', 'Goals'], ['reports', 'Reports'],
  ['cashflow', 'Cash Flow'], ['accounts', 'Accounts'], ['insights', 'Insights'],
  ['compare', 'Compare'], ['about', 'About'],
];

const state = {
  month: 'nov',
  tx: { cat: 'All', q: '', sort: 'date' },
  bills: 'all',
};

function route() {
  const hash = location.hash.replace(/^#\/?/, '') || 'dashboard';
  return NAV.some(([key]) => key === hash) ? hash : 'dashboard';
}

function render() {
  const page = route();
  const app = document.getElementById('app');
  let html = '';
  if (page === 'dashboard') html = renderDashboard(state.month);
  else if (page === 'transactions') html = renderTransactions(state.tx);
  else if (page === 'budgets') html = renderBudgets();
  else if (page === 'bills') html = renderBills(state.bills);
  else if (page === 'goals') html = renderGoals();
  else if (page === 'reports') html = renderReports();
  else if (page === 'cashflow') html = renderCashFlow();
  else if (page === 'accounts') html = renderAccounts();
  else if (page === 'insights') html = renderInsights();
  else if (page === 'compare') html = renderCompare();
  else html = renderAbout();
  app.innerHTML = html;
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#/' + page);
  });
  document.getElementById('page-title').textContent =
    'Hearth & Ledger - ' + NAV.find(([key]) => key === page)[1];
}

function rerenderTx() {
  document.getElementById('app').innerHTML = renderTransactions(state.tx);
}

document.getElementById('app').addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'pick-month') {
    state.month = el.dataset.month;
    render();
  } else if (action === 'tx-csv') {
    const rows = currentTxRows(state.tx);
    downloadCSV('hearth-ledger-transactions-november.csv',
      ['Date', 'Description', 'Category', 'Amount'],
      rows.map((r) => [r.date, r.desc, r.cat, r.amount]));
  } else if (action === 'tx-reset') {
    state.tx = { cat: 'All', q: '', sort: 'date' };
    rerenderTx();
  } else if (action === 'budgets-csv') {
    downloadCSV('hearth-ledger-budgets-november.csv',
      ['Category', 'Budget', 'Spent', 'Left'],
      CATEGORIES.map((c) => [c.name, c.budget, c.spent, c.budget - c.spent]));
  } else if (action === 'bills-filter') {
    state.bills = el.dataset.filter;
    render();
  } else if (action === 'bills-csv') {
    const list = BILLS.filter((b) => state.bills === 'all' || b.status === state.bills);
    downloadCSV('hearth-ledger-bills-november.csv',
      ['Bill', 'Amount', 'Due', 'Status'],
      list.map((b) => [b.name, b.amount, b.due, b.status]));
  }
});

document.getElementById('app').addEventListener('change', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  if (el.dataset.action === 'tx-cat') { state.tx.cat = el.value; rerenderTx(); }
  if (el.dataset.action === 'tx-sort') { state.tx.sort = el.value; rerenderTx(); }
});

document.getElementById('app').addEventListener('input', (event) => {
  const el = event.target.closest('[data-action="tx-search"]');
  if (!el) return;
  state.tx.q = el.value;
  rerenderTx();
  const box = document.querySelector('[data-action="tx-search"]');
  if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
});

window.addEventListener('hashchange', render);
render();
