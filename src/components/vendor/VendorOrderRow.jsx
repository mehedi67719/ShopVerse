const statusColors = { Pending: "warning", Processing: "info", Shipped: "primary", Delivered: "success" }

export default function VendorOrderRow({ order }) {
  return (
    <div className="vendor-order-row">
      <span>#{order.id}</span>
      <span>{order.customer}</span>
      <span>{order.date}</span>
      <span>${order.total.toFixed(2)}</span>
      <span className={`badge badge-${statusColors[order.status]}`}>{order.status}</span>
      <div className="vendor-order-actions">
        <button className="btn btn-outline btn-sm">View</button>
        <button className="btn btn-outline btn-sm">Update</button>
      </div>
    </div>
  )
}
