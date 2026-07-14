export default function SortDropdown({ value, onChange }) {
  return (
    <div className="sort-dropdown">
      <label>Sort by:</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="popular">Most Popular</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="newest">Newest</option>
        <option value="rating">Highest Rated</option>
      </select>
    </div>
  )
}
