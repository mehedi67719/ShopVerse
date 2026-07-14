import { useState } from "react"
import { categories } from "../data/products"
import CategoryGrid from "../components/category/CategoryGrid"
import ProductGrid from "../components/product/ProductGrid"
import { products } from "../data/products"
import Breadcrumb from "../components/common/Breadcrumb"
import FilterPanel from "../components/search/FilterPanel"
import SortDropdown from "../components/search/SortDropdown"
import Pagination from "../components/common/Pagination"

export default function Categories() {
  const [filters, setFilters] = useState({ category: "All", maxPrice: 200, minRating: 0 })

  const filtered = products.filter((p) => {
    if (filters.category !== "All" && p.category !== filters.category) return false
    if (p.price > filters.maxPrice) return false
    if (filters.minRating && p.rating < filters.minRating) return false
    return true
  })

  return (
    <div className="page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Categories" }]} />
        <h1>Shop by Category</h1>
        <CategoryGrid categories={categories} />
        <div className="products-section">
          <aside className="sidebar-filters">
            <FilterPanel filters={filters} onChange={setFilters} />
          </aside>
          <div className="products-main">
            <div className="products-toolbar">
              <span>{filtered.length} products found</span>
              <SortDropdown value="popular" onChange={() => {}} />
            </div>
            <ProductGrid products={filtered} />
            <Pagination current={1} total={3} onChange={() => {}} />
          </div>
        </div>
      </div>
    </div>
  )
}
