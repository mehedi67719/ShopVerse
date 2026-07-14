export default function ColorSelector({ colors, selected, onChange }) {
  if (!colors?.length) return null
  return (
    <div className="color-selector">
      <label>Color:</label>
      <div className="color-options">
        {colors.map((c) => (
          <button
            key={c}
            className={`color-btn ${c === selected ? "active" : ""}`}
            style={{ backgroundColor: c }}
            onClick={() => onChange(c)}
            aria-label={c}
          >
            {c === selected && <i className="fas fa-check" style={{ color: c === "#fff" || c === "#ddd" || c === "#C0C0C0" ? "#333" : "#fff" }}></i>}
          </button>
        ))}
      </div>
    </div>
  )
}
