import ProductGrid from "../product/ProductGrid"
import { products } from "../../data/products"

export default function FeaturedProducts() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-subtitle">Featured Items</span>
            <h2>Popular Products</h2>
          </div>
          <ProductGrid products={products.slice(0, 8)} />
        </div>
      </div>
    </section>
  )
}
