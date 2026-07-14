export default function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="qty-selector">
      <button className="qty-btn" disabled={value <= min} onClick={() => onChange(value - 1)}><i className="fas fa-minus"></i></button>
      <span className="qty-value">{value}</span>
      <button className="qty-btn" disabled={value >= max} onClick={() => onChange(value + 1)}><i className="fas fa-plus"></i></button>
    </div>
  )
}
