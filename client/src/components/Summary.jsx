export default function Summary({ summary }) {
  if (!summary) return null;
  return (
    <div className="card">
      <h2>Total: ₹{summary.total.toFixed(2)}</h2>
      {summary.byCategory.map((c) => {
        const pct = summary.total ? (c.total / summary.total) * 100 : 0;
        return (
          <div key={c.category} className="bar-row">
            <span>{c.category} ({c.count})</span>
            <div className="bar"><div style={{ width: `${pct}%` }} /></div>
            <span>₹{c.total.toFixed(2)}</span>
          </div>
        );
      })}
    </div>
  );
}
