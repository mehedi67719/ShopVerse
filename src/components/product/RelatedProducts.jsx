import { products } from "../../data/products"
import ProductGrid from "./ProductGrid"

export default function RelatedProducts({ category, excludeId }) {
  const related = products.filter((p) => p.category === category && p.id !== excludeId).slice(0, 4)
  if (!related.length) return null
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Related Products</h2>
        </div>
        <ProductGrid products={related} />
      </div>
    </section>
  )
}
