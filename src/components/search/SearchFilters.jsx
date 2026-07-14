import FilterPanel from "./FilterPanel"
import SortDropdown from "./SortDropdown"

export default function SearchFilters({ filters, onFilterChange, sort, onSortChange }) {
  return (
    <div className="search-filters">
      <FilterPanel filters={filters} onChange={onFilterChange} />
      <SortDropdown value={sort} onChange={onSortChange} />
    </div>
  )
}
