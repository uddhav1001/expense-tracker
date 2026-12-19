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
git clone <your-repo-url> && cd expense-tracker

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
_Add screenshots here (docs/screenshot-1.png ...) or a link to a short demo video._

## Known Limitations
- No authentication (single shared list of expenses)
- Currency is fixed to INR
- Pagination exists in the API but the UI loads the first page only
- (add anything else you discover)

## AI Development Experience (Code0)
_Write this in your own words, honestly, based on what you actually did._

| # | Task | How Code0 helped | What I verified myself | Outcome |
|---|------|------------------|------------------------|---------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
