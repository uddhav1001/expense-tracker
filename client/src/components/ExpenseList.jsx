export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) return <p className="muted">No expenses found.</p>;
  return (
    <ul className="list">
      {expenses.map((e) => (
        <li key={e._id} className="card item">
          <div>
            <strong>{e.title}</strong>
            <div className="muted">{e.category} · {new Date(e.date).toLocaleDateString()}</div>
            {e.note && <div className="muted">{e.note}</div>}
          </div>
          <div className="right">
            <div className="amount">₹{e.amount.toFixed(2)}</div>
            <button className="link" onClick={() => onEdit(e)}>Edit</button>
            <button className="link danger" onClick={() => onDelete(e._id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
