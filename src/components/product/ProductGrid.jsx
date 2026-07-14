import ProductCard from "./ProductCard"

export default function ProductGrid({ products, cols = 4 }) {
  return (
    <div className={`product-grid cols-${cols}`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
