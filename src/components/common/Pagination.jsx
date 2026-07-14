export default function Pagination({ current, total, onChange }) {
  return (
    <div className="pagination">
      <button disabled={current === 1} onClick={() => onChange(current - 1)} className="page-btn"><i className="fas fa-chevron-left"></i></button>
      {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
        <button key={p} className={`page-btn ${p === current ? "active" : ""}`} onClick={() => onChange(p)}>{p}</button>
      ))}
      <button disabled={current === total} onClick={() => onChange(current + 1)} className="page-btn"><i className="fas fa-chevron-right"></i></button>
    </div>
  )
}
