export default function FilterPanel({ filters, onChange }) {
  const categories = ["All", "Electronics", "Fashion", "Sports", "Beauty", "Home"]

  return (
    <div className="filter-panel">
      <h4>Category</h4>
      <div className="filter-options">
        {categories.map((c) => (
          <button key={c} className={`filter-btn ${filters.category === c ? "active" : ""}`} onClick={() => onChange({ ...filters, category: c })}>
            {c}
          </button>
        ))}
      </div>
      <h4>Price Range</h4>
      <div className="price-range">
        <input type="range" min="0" max="200" value={filters.maxPrice || 200} onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })} />
        <span>Up to ${filters.maxPrice || 200}</span>
      </div>
      <h4>Rating</h4>
      <div className="filter-options">
        {[4, 3, 2, 1].map((r) => (
          <button key={r} className={`filter-btn ${filters.minRating === r ? "active" : ""}`} onClick={() => onChange({ ...filters, minRating: filters.minRating === r ? 0 : r })}>
            {r}+ <i className="fas fa-star"></i>
          </button>
        ))}
      </div>
    </div>
  )
}
