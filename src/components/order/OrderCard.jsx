import { Link } from "react-router-dom"

const statusColors = { Pending: "warning", Processing: "info", Shipped: "primary", Delivered: "success", Cancelled: "danger" }

export default function OrderCard({ order }) {
  return (
    <div className="order-card">
      <div className="order-card-header">
        <span><strong>Order #{order.id}</strong> | {order.date}</span>
        <span className={`badge badge-${statusColors[order.status]}`}>{order.status}</span>
      </div>
      <div className="order-card-body">
        {order.items.map((item, i) => (
          <div key={i} className="order-item-mini">
            <img src={item.image} alt={item.name} />
            <div>
              <p>{item.name} x{item.qty}</p>
              <p className="text-muted">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="order-card-footer">
        <span>Total: <strong>${order.total.toFixed(2)}</strong></span>
        <Link to={`/track-order/${order.id}`} className="btn btn-outline btn-sm">Track Order</Link>
      </div>
    </div>
  )
}
