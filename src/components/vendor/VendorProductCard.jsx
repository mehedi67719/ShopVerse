import PriceDisplay from "../common/PriceDisplay"

export default function VendorProductCard({ product }) {
  return (
    <div className="vendor-product-card">
      <div className="vendor-product-img">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="vendor-product-info">
        <h4>{product.name}</h4>
        <PriceDisplay price={product.price} originalPrice={product.originalPrice} />
        <p className="text-muted">Sold: {product.sold || 24}</p>
      </div>
      <div className="vendor-product-actions">
        <button className="btn btn-outline btn-sm">Edit</button>
        <button className="btn btn-outline btn-sm text-danger">Delete</button>
      </div>
    </div>
  )
}
