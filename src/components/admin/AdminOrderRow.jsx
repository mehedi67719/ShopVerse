const statusColors = { Pending: "warning", Processing: "info", Shipped: "primary", Delivered: "success", Cancelled: "danger" }

export default function AdminOrderRow({ order }) {
  return (
    <div className="admin-table-row">
      <strong>#{order.id}</strong>
      <span>{order.customer}</span>
      <span>{order.date}</span>
      <span>${order.total.toFixed(2)}</span>
      <span className={`badge badge-${statusColors[order.status]}`}>{order.status}</span>
      <div className="admin-actions">
        <button className="btn btn-outline btn-sm">View</button>
        <button className="btn btn-outline btn-sm">Update</button>
      </div>
    </div>
  )
}
