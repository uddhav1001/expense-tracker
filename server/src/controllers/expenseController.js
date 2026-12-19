const mongoose = require('mongoose');
const Expense = require('../models/Expense');

const httpError = (status, message) => Object.assign(new Error(message), { status });

// Wraps async handlers so rejected promises reach the error middleware
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const monthRange = (month) => {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw httpError(400, 'month must be in YYYY-MM format');
  const [y, m] = month.split('-').map(Number);
  return { $gte: new Date(Date.UTC(y, m - 1, 1)), $lt: new Date(Date.UTC(y, m, 1)) };
};

const buildFilter = ({ category, month }) => {
  const filter = {};
  if (category) filter.category = category;
  if (month) filter.date = monthRange(month);
  return filter;
};

const assertValidId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw httpError(400, 'Invalid expense id');
};

// GET /api/expenses?category=&month=YYYY-MM&page=1&limit=20
exports.getExpenses = asyncHandler(async (req, res) => {
  const filter = buildFilter(req.query);
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 20, 1), 100);

  const [data, total] = await Promise.all([
    Expense.find(filter).sort({ date: -1, createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Expense.countDocuments(filter),
  ]);
  res.json({ data, total, page, pages: Math.ceil(total / limit) });
});

// GET /api/expenses/summary?month=YYYY-MM
exports.getSummary = asyncHandler(async (req, res) => {
  const filter = buildFilter({ month: req.query.month });
  const byCategory = await Expense.aggregate([
    { $match: filter },
    { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    { $sort: { total: -1 } },
  ]);
  const total = byCategory.reduce((sum, c) => sum + c.total, 0);
  res.json({
    total: Math.round(total * 100) / 100,
    byCategory: byCategory.map((c) => ({ category: c._id, total: c.total, count: c.count })),
  });
});

// POST /api/expenses
exports.createExpense = asyncHandler(async (req, res) => {
  const { title, amount, category, date, note } = req.body;
  const expense = await Expense.create({ title, amount, category, date, note });
  res.status(201).json(expense);
});

// PUT /api/expenses/:id
exports.updateExpense = asyncHandler(async (req, res) => {
  assertValidId(req.params.id);
  const { title, amount, category, date, note } = req.body;
  const expense = await Expense.findByIdAndUpdate(
    req.params.id,
    { title, amount, category, date, note },
    { new: true, runValidators: true }
  );
  if (!expense) throw httpError(404, 'Expense not found');
  res.json(expense);
});

// DELETE /api/expenses/:id
exports.deleteExpense = asyncHandler(async (req, res) => {
  assertValidId(req.params.id);
  const expense = await Expense.findByIdAndDelete(req.params.id);
  if (!expense) throw httpError(404, 'Expense not found');
  res.json({ message: 'Expense deleted' });
});
