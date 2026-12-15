# Personal Budget Planner

A responsive web app for planning a monthly budget. Set how much you want to spend each month, record income and expenses, and see straight away how much of the budget is left.

Built with HTML5, CSS3 and JavaScript for the Software Project III course. All data is saved in the browser with Local Storage, so there is no server, database or login.

![Dashboard on desktop](docs/screenshots/dashboard-desktop.png)

## Features

- **Add budget entries.** Record an expense or income with a description, amount, date, category and an optional note. The form checks every field and explains what to fix.
- **Calculate the remaining budget.** Remaining budget = monthly budget minus the month's expenses. The dashboard also shows the share used, how much of the month has passed, and how much can be spent per day.
- **Live preview while typing.** The entry form shows what will be left of the month's budget after the amount being typed, and warns when it would go over.
- **Monthly budgets.** Set a budget for the current month, the five months before it or the next two.
- **Running balance.** Each expense in the month list shows how much budget was left after it.
- **Filter and search.** Filter the Summary by month, type and category, and search descriptions and notes while typing. Totals are recalculated for the entries shown.
- **Charts.** Spending by category, and budget against spending for six months.
- **Delete entries** after a confirmation dialog. Every total updates at once.
- **Export to CSV** for Excel or Google Sheets.
- **Sample data.** Six months of sample entries load on the first visit. Buttons in the footer load them again or clear everything.
- **Responsive.** Works on desktop, tablet and mobile. On phones the navigation becomes a bottom tab bar.

## Pages

| Page | File | What it does |
|---|---|---|
| Dashboard | `index.html` | Remaining budget for a month with a today marker, month totals, spending by category, latest entries |
| Budget Entry | `entry.html` | Add entries with validation and a live preview, set the monthly budget, list the month's entries with running balance and delete buttons |
| Summary | `summary.html` | Filters and search, totals, category chart, six-month comparison, table of entries with delete buttons, CSV export |

## Technologies

- **HTML5**: page structure, forms, tables and the `<dialog>` element
- **CSS3**: custom properties, Flexbox, Grid and media queries
- **JavaScript (ES6)**: DOM updates, events, form validation and calculations
- **Local Storage**: saves entries and budgets in the browser
- **Git and GitHub**: version control
- **Google Fonts** (Bricolage Grotesque, Source Sans 3), with system fonts as a fallback

No frameworks, libraries or build tools are needed.

## How to run

**Option 1: VS Code and Live Server.** Open the folder in Visual Studio Code, install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

**Option 2: Python**

```bash
cd personal-budget-planner
python -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` by double-clicking also works.

The planner starts with sample data. To start empty, click **Clear all data** at the bottom of any page.

## Project structure

```
personal-budget-planner/
├── index.html          Dashboard page
├── entry.html          Budget Entry page
├── summary.html        Summary page
├── css/style.css       All styles, including the responsive rules
├── js/
│   ├── data.js         Categories and sample data
│   ├── helpers.js      Money, date and text helpers
│   ├── storage.js      Local Storage: load, save, add and delete
│   ├── budget.js       Calculations: totals, remaining budget, filters
│   ├── ui.js           Shared toast, dialog, list and chart builders
│   ├── dashboard.js    Dashboard page
│   ├── entry.js        Budget Entry page
│   └── summary.js      Summary page
├── assets/images/      Logo, favicon and illustration (SVG)
└── docs/
    ├── project-document.md   Description, requirements, architecture, wireframes
    └── screenshots/          Screenshots used in this README
```

## How the data is stored

`budgetPlanner.entries` is an array of entries:

```json
{ "id": "entry-m4k2x1-a9f3c", "type": "expense", "description": "Groceries", "category": "food",
  "amount": 2400, "date": "2026-12-02", "note": "" }
```

`budgetPlanner.budgets` holds the budget of each month:

```json
{ "2026-12": 11000, "2026-11": 11000 }
```

## Screenshots

**Budget Entry** with the live preview:

![Budget Entry](docs/screenshots/entry-desktop.png)

**Summary** with filters, charts and table:

![Summary](docs/screenshots/summary-desktop.png)

**Mobile**:

<p>
  <img src="docs/screenshots/dashboard-mobile.png" alt="Dashboard on a phone" width="250">
  <img src="docs/screenshots/entry-mobile.png" alt="Budget Entry on a phone" width="250">
  <img src="docs/screenshots/summary-mobile.png" alt="Summary on a phone" width="250">
</p>

## Group members

| Name | Student ID |
|---|---|
| _Add name_ | _Add ID_ |
| _Add name_ | _Add ID_ |

## Course

Software Project III
