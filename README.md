# Expense Tracker (MERN)

A full-stack expense tracker to record spending, filter by month/category, and see a category-wise summary.

## Features
- Add, edit, delete expenses (CRUD)
- Filter by month and category, paginated API
- Monthly summary grouped by category (MongoDB aggregation)
- Server-side validation + friendly error messages shown in the UI
- Automated API tests (Jest + Supertest + in-memory MongoDB)

## Tech Stack
MongoDB + Mongoose, Express.js, React (Vite), Node.js, Jest/Supertest

## Architecture
```
client (React, Vite)  --/api proxy-->  server (Express)  -->  MongoDB
server/src: routes -> controllers -> models, + middleware/errorHandler
```

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/expenses?month=YYYY-MM&category=Food&page=1&limit=20 | List (filter + paginate) |
| GET | /api/expenses/summary?month=YYYY-MM | Totals by category |
| POST | /api/expenses | Create |
| PUT | /api/expenses/:id | Update |
| DELETE | /api/expenses/:id | Delete |

## Setup
Prerequisites: Node.js 18+, MongoDB running locally (or a MongoDB Atlas URI).

```bash
git clone https://github.com/uddhav1001/expense-tracker.git && cd expense-tracker

# backend
cd server
npm install
cp .env.example .env     # edit MONGO_URI if needed
npm run dev              # http://localhost:5000

# frontend (new terminal)
cd client
npm install
npm run dev              # http://localhost:5173
```

## Run tests
```bash
cd server && npm test
```

## Screenshots

| Home | Edit Expense |
|---|---|
| ![Home](doc/home.png.JPG) | ![Edit Expense](doc/edit.png.JPG) |

| Delete Expense | Validation |
|---|---|
| ![Delete Expense](doc/delete.png.JPG) | ![Validation](doc/validation.png.JPG) |

| Error State | Tests |
|---|---|
| ![Error State](doc/error-state.png.JPG) | ![Tests](doc/tests.png.JPG) |

## Known Limitations
- No authentication (single shared list of expenses)
- Currency is fixed to INR
- Pagination exists in the API but the UI loads the first page only

## AI Development Experience (Code0)

I installed the Code0 VS Code extension and used it directly inside `C:\expense-tracker` as an AI coding assistant for codebase exploration, feature implementation, test authoring, and code review. Rather than blindly accepting suggestions, I verified each explanation against the source files, tested UI changes in the running app, and ran the Jest test suite after edits.

### Specific Tasks Performed with Code0

| # | Task | How Code0 helped | What I verified myself | Outcome |
|---|---|---|---|---|
| 1 | Explain project structure & trace "Add expense" flow | Mapped the full request path from `client/src/components/ExpenseForm.jsx` and `client/src/api.js` through the Vite `/api` proxy to `expenseRoutes.js`, `expenseController.js`, and `Expense.js`. | Opened the referenced files and traced the form submit payload, Mongoose validation, and response handling. | Clear end-to-end understanding of the MERN data flow. |
| 2 | Explain MongoDB aggregation in `getSummary` | Broke down the aggregation pipeline stages (`$match` by month date range, `$group` by `category` with `$sum`, and `$sort`). | Checked `getSummary` in `server/src/controllers/expenseController.js` and compared output against UI summary totals. | Confirmed how category totals are computed server-side. |
| 3 | Add `Education` expense category | Identified both places defining allowed categories (`server/src/models/Expense.js` enum and `client/src/api.js` `CATEGORIES` array) and added `Education`. | Tested creating and filtering `Education` expenses in the UI and checked database persistence. | `Education` category works end-to-end in UI, API, and schema validation. |
| 4 | Write Jest tests for category creation & filtering | Added test cases in `server/tests/expense.test.js` for creating an `Education` expense and filtering `GET /api/expenses?category=Education`. | Ran `cd server && npm test` and inspected assertions and status codes. | Automated test coverage expanded and passing. |
| 5 | Review `errorHandler.js` for improvements | Reviewed `server/src/middleware/errorHandler.js` for Mongoose `ValidationError`, `CastError` (invalid ObjectId), and fallback 500 handling. | Verified validation and invalid-ID error responses in the UI error states and API tests. | Confirmed consistent, user-friendly JSON error responses. |
