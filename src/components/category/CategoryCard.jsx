import { Link } from "react-router-dom"

export default function CategoryCard({ category }) {
  return (
    <Link to={`/categories?cat=${category.name}`} className="category-card">
      <div className="category-card-image">
        <img src={category.image} alt={category.name} loading="lazy" />
        <div className="category-overlay">
          <h3>{category.name}</h3>
          <span>{category.count} Products</span>
        </div>
      </div>
    </Link>
  )
}
