export default function SearchBar({ value, onChange, onSearch }) {
  return (
    <form className="search-bar-component" onSubmit={(e) => { e.preventDefault(); onSearch?.() }}>
      <i className="fas fa-search"></i>
      <input type="text" placeholder="Search products..." value={value} onChange={(e) => onChange(e.target.value)} />
      <button type="submit" className="btn btn-primary">Search</button>
    </form>
  )
}
