import { categories } from "../../data/products"
import CategoryCard from "../category/CategoryCard"

export default function CategoriesSection() {
  return (
    <section className="section section-gray">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-subtitle">Categories</span>
            <h2>Shop by Category</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      </div>
    </section>
  )
}
