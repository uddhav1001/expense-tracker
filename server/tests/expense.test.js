process.env.NODE_ENV = 'test';
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const Expense = require('../src/models/Expense');

let mongod;
beforeAll(async () => {
  let uri = process.env.TEST_MONGO_URI;
  if (!uri) {
    mongod = await MongoMemoryServer.create();
    uri = mongod.getUri();
  }
  await mongoose.connect(uri);
}, 600000);
afterEach(async () => { await Expense.deleteMany({}); });
afterAll(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

const valid = { title: 'Lunch', amount: 120.5, category: 'Food', date: '2026-12-10' };

describe('Expense API', () => {
  test('creates an expense', async () => {
    const res = await request(app).post('/api/expenses').send(valid);
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Lunch');
    expect(await Expense.countDocuments()).toBe(1);
  });

  test('rejects negative amount and missing title', async () => {
    const res = await request(app).post('/api/expenses').send({ amount: -5 });
    expect(res.status).toBe(400);
    expect(res.body.errors.length).toBeGreaterThanOrEqual(2);
  });

  test('rejects invalid category', async () => {
    const res = await request(app).post('/api/expenses').send({ ...valid, category: 'Aliens' });
    expect(res.status).toBe(400);
  });

  test('creates an expense with the Education category', async () => {
    const res = await request(app).post('/api/expenses').send({ ...valid, category: 'Education' });
    expect(res.status).toBe(201);
    expect(res.body.category).toBe('Education');
  });

  test('lists and filters by month', async () => {
    await Expense.create([valid, { ...valid, title: 'Old', date: '2026-01-05' }]);
    const res = await request(app).get('/api/expenses?month=2026-12');
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(1);
    expect(res.body.data[0].title).toBe('Lunch');
  });

  test('filters expenses by category', async () => {
    await Expense.create([
      valid,
      { ...valid, title: 'Bus fare', category: 'Transport', amount: 50 },
      { ...valid, title: 'Textbooks', category: 'Education', amount: 900 },
    ]);

    const res = await request(app).get('/api/expenses?category=Education');

    expect(res.status).toBe(200);
    expect(res.body.total).toBe(1);
    expect(res.body.data[0].title).toBe('Textbooks');
  });

  test('rejects malformed month filter', async () => {
    const res = await request(app).get('/api/expenses?month=December');
    expect(res.status).toBe(400);
  });

  test('updates an expense with validation', async () => {
    const e = await Expense.create(valid);
    const ok = await request(app).put(`/api/expenses/${e._id}`).send({ ...valid, amount: 200 });
    expect(ok.status).toBe(200);
    expect(ok.body.amount).toBe(200);
    const bad = await request(app).put(`/api/expenses/${e._id}`).send({ ...valid, amount: 0 });
    expect(bad.status).toBe(400);
  });

  test('returns 400 for bad id and 404 for missing id', async () => {
    expect((await request(app).delete('/api/expenses/abc')).status).toBe(400);
    const missing = new mongoose.Types.ObjectId();
    expect((await request(app).delete(`/api/expenses/${missing}`)).status).toBe(404);
  });

  test('deletes an expense', async () => {
    const e = await Expense.create(valid);
    const res = await request(app).delete(`/api/expenses/${e._id}`);
    expect(res.status).toBe(200);
    expect(await Expense.countDocuments()).toBe(0);
  });

  test('summary groups by category', async () => {
    await Expense.create([valid, { ...valid, title: 'Taxi', category: 'Transport', amount: 80 }, { ...valid, title: 'Dinner', amount: 100 }]);
    const res = await request(app).get('/api/expenses/summary?month=2026-12');
    expect(res.body.total).toBe(300.5);
    expect(res.body.byCategory.find((c) => c.category === 'Food').count).toBe(2);
  });
});
