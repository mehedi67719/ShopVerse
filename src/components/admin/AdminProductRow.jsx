export default function AdminProductRow({ product }) {
  return (
    <div className="admin-table-row">
      <div className="admin-product-info">
        <img src={product.image} alt="" className="admin-thumb" />
        <strong>{product.name}</strong>
      </div>
      <span>{product.category}</span>
      <span>${product.price.toFixed(2)}</span>
      <span className={`badge badge-${product.stock > 0 ? "success" : "danger"}`}>{product.stock > 0 ? "In Stock" : "Out of Stock"}</span>
      <div className="admin-actions">
        <button className="btn btn-outline btn-sm">Edit</button>
        <button className="btn btn-outline btn-sm text-danger">Delete</button>
      </div>
    </div>
  )
}
