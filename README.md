# Hearth & Ledger

![Dashboard](screenshots/01-dashboard.png)
![Compare](screenshots/02-compare.png)
![Transactions](screenshots/03-transactions.png)

A household budget site for one fictional family: November 2026 income of $5,850, spending of $4,312, and $1,538 left over, a 26.3% savings rate.

## What it does

- **Dashboard** — income, spending, leftover and savings rate, with a November/October picker that swaps the month's figures.
- **Transactions** — all 80 November purchases, filterable by category, searchable, sortable, with a running count and total, and a CSV download.
- **Budgets** — ten categories against a $4,760 budget, $448 left, over-budget categories flagged, CSV download.
- **Bills** — twelve scheduled payments, paid/unpaid filters, CSV download.
- **Goals** — five savings goals with monthly contributions and estimated finish dates.
- **Reports** — spending by category and by week, best and worst included.
- **Cash Flow** — money in and out each week, with a running balance that closes at the $10,000 net worth.
- **Accounts** — checking, savings, credit card and cash, adding up to that same $10,000.
- **Insights** — six findings computed from the data, each pointing at the page that proves it.
- **Compare** — October vs November side by side per category, with a verdict computed from the numbers: November saved $209.
- **About** — how to use the site and how the figures are built.

## Run it

Serve `app/` with any static server, for example:

```
npx serve app
```

then open http://localhost:3000. No build step, no network requests: every script, stylesheet and figure is a file under `app/`.

## Hand in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts` library.

## Structure

```
app/
  index.html   shell, navigation, loads app.js
  style.css    warm hearth palette, phone layout under 640px
  data.js      every figure: transactions, categories, bills, goals, accounts
  charts.js    hand-drawn SVG bar charts, no chart library
  render.js    one renderer per page, insights computed from the data
  csv.js       client-side CSV download via Blob
  app.js       hash router, filters, sort, search, month picker
main.ts        hand-in program
screenshots/   four renders of the site
```

## License

MIT. See LICENSE.
