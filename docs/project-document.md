# Personal Budget Planner: Design Document

## 1. Description and objectives
Personal Budget Planner is a browser-based app for planning a monthly budget. The user sets a budget for a month, records income and expenses, and sees at once how much is left. All data stays in the browser (Local Storage), so no backend is needed.

Objectives:
- Make it quick to record every taka that comes in or goes out.
- Show the remaining budget and how fast it is being used.
- Show where the money went, month by month.

## 2. Functional requirements
| ID | Requirement |
|----|-------------|
| FR1 | The user can add an income or expense with description, amount, date, category and an optional note. |
| FR2 | The system validates the form and shows an error message under each invalid field. |
| FR3 | The user can set a budget for each month. |
| FR4 | The system calculates the remaining budget (budget minus the month's expenses), the share used, and the amount that can be spent per day. |
| FR5 | The entry form shows a live preview of the budget left after the amount being typed. |
| FR6 | The user can filter entries by month, type and category, and search descriptions and notes. Totals update for the entries shown. |
| FR7 | The user can delete an entry after confirming; every total updates at once. |
| FR8 | The system shows spending by category and budget against spending for six months. |
| FR9 | The user can export the filtered entries to a CSV file. |
| FR10 | Data is saved in Local Storage and kept after the page is reloaded. |

## 3. Software architecture
```mermaid
flowchart LR
  U[User] --> P[Pages: index.html, entry.html, summary.html]
  P --> S[css/style.css]
  P --> PS[Page scripts: dashboard.js, entry.js, summary.js]
  PS --> UI[ui.js: toast, dialog, lists, charts]
  PS --> B[budget.js: calculations and filters]
  B --> ST[storage.js: load, save, add, delete]
  UI --> H[helpers.js]
  ST --> D[data.js: categories and sample data]
  ST <--> L[(Browser Local Storage)]
```

## 4. Wireframes
Dashboard
```
+--------------------------------------------------+
| [logo] Budget Planner   Dashboard | Entry | Summary
| Dashboard                          [Month v]     |
| +----------------------------------------------+ |
| | Remaining budget   3,350                      | |
| | [=========70%=======|=today=|---------------] | |
| +----------------------------------------------+ |
| [Spent] [Income] [Used %] [Month %] [Per day]    |
| Spending by category   |  Latest entries         |
| Food   [=====]         |  Movie night   -500     |
+--------------------------------------------------+
```
Budget Entry
```
+---------------------------+----------------------+
| Add an entry              | Monthly budget       |
| (Expense)(Income)         | [Month v]            |
| [Description............] | [Budget] (Save)      |
| [Amount]  [Date]          | 3,350 left of 11,000 |
| [Category v] [Note......] +----------------------+
| Preview: 3,050 would be left                     |
| (Add entry)                                      |
+---------------------------+----------------------+
| Entries this month: description, amount, balance, (Delete)
+--------------------------------------------------+
```
Summary
```
+--------------------------------------------------+
| Summary                              (Export CSV)|
| [Month v][Type v][Category v][Search..](Clear)   |
| [Income] [Expenses] [Net] [Entries]              |
| Spending by category   |  Budget vs spending     |
| Table: date | description | category | amount | x |
+--------------------------------------------------+
```
On phones (under 700px) the navigation becomes a bottom tab bar and columns stack into one.
