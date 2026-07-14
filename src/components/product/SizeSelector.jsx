export default function SizeSelector({ sizes, selected, onChange }) {
  if (!sizes?.length) return null
  return (
    <div className="size-selector">
      <label>Size:</label>
      <div className="size-options">
        {sizes.map((s) => (
          <button key={s} className={`size-btn ${s === selected ? "active" : ""}`} onClick={() => onChange(s)}>{s}</button>
        ))}
      </div>
    </div>
  )
}
