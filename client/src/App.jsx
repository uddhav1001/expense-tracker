import { useCallback, useEffect, useState } from 'react';
import { api, CATEGORIES } from './api';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';

const currentMonth = () => new Date().toISOString().slice(0, 7);

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(null);
  const [month, setMonth] = useState(currentMonth());
  const [category, setCategory] = useState('');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [list, sum] = await Promise.all([
        api.list({ month, category }),
        api.summary({ month }),
      ]);
      setExpenses(list.data);
      setSummary(sum);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [month, category]);

  useEffect(() => { load(); }, [load]);

  const save = async (data) => {
    if (editing) await api.update(editing._id, data);
    else await api.create(data);
    setEditing(null);
    await load();
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await api.remove(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="container">
      <h1>Expense Tracker</h1>
      {error && <p className="error">{error}</p>}
      <div className="grid">
        <section>
          <ExpenseForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} />
          <Summary summary={summary} />
        </section>
        <section>
          <div className="filters">
            <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          {loading ? <p className="muted">Loading...</p> : (
            <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={remove} />
          )}
        </section>
      </div>
    </main>
  );
}
