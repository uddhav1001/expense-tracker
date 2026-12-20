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

I used the Code0 VS Code extension while building and checking this project. It helped me understand how the frontend and backend connect, add a small feature, write extra tests, and review error handling. After each step, I read the code myself and tested the changes in the browser and with Jest.

### Specific Tasks Performed with Code0

| # | Task | How Code0 helped | What I verified myself | Outcome |
|---|---|---|---|---|
| 1 | Understand project structure & "Add expense" flow | Showed how submitting the form in `ExpenseForm.jsx` goes through `api.js`, the Vite proxy, `expenseRoutes.js`, `expenseController.js`, and `Expense.js`. | Opened each file and checked the request payload and response. | Understood how data moves from React to MongoDB. |
| 2 | Understand `getSummary` aggregation | Explained the MongoDB aggregation steps (`$match` for the selected month, `$group` by category with `$sum`, and `$sort`). | Checked `getSummary` in `expenseController.js` and compared it with the summary shown in the UI. | Understood how category totals are calculated. |
| 3 | Add `Education` category | Pointed out both places where categories are listed (`Expense.js` on the server and `api.js` on the client) and added `Education`. | Added an `Education` expense in the UI and filtered by it. | New category works in both UI and API. |
| 4 | Add Jest tests for category | Helped write tests in `expense.test.js` for creating an `Education` expense and filtering by `category=Education`. | Ran `cd server && npm test` and checked the test assertions. | Tests pass for the new category and filter. |
| 5 | Review `errorHandler.js` | Checked how `ValidationError`, `CastError` (bad ID), and 500 errors are handled. | Tested invalid inputs and bad IDs in the UI and API tests. | Confirmed clean error messages are returned. |
