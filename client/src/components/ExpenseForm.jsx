import { useEffect, useState } from 'react';
import { CATEGORIES } from '../api';

const today = () => new Date().toISOString().slice(0, 10);
const empty = { title: '', amount: '', category: 'Food', date: today(), note: '' };

export default function ExpenseForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setErrors([]);
    setForm(editing ? { ...editing, date: editing.date.slice(0, 10), note: editing.note || '' } : empty);
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors([]);
    try {
      await onSubmit({ ...form, amount: Number(form.amount) });
      if (!editing) setForm(empty);
    } catch (err) {
      setErrors(err.details.length ? err.details : [err.message]);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{editing ? 'Edit expense' : 'Add expense'}</h2>
      {errors.length > 0 && (
        <ul className="error">{errors.map((m) => <li key={m}>{m}</li>)}</ul>
      )}
      <input name="title" placeholder="Title (e.g. Lunch)" value={form.title} onChange={change} />
      <input name="amount" type="number" step="0.01" placeholder="Amount" value={form.amount} onChange={change} />
      <select name="category" value={form.category} onChange={change}>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input name="date" type="date" value={form.date} onChange={change} />
      <textarea name="note" placeholder="Note (optional)" value={form.note} onChange={change} />
      <div className="row">
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
