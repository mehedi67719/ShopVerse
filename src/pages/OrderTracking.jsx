import { useParams } from "react-router-dom"
import OrderTimeline from "../components/order/OrderTimeline"
import OrderItem from "../components/order/OrderItem"
import Breadcrumb from "../components/common/Breadcrumb"

export default function OrderTracking() {
  const { id } = useParams()

  const items = [
    { id: 1, name: "Wireless Bluetooth Headphones", qty: 1, price: 79.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100", size: "", color: "#000" },
    { id: 2, name: "Phone Case", qty: 2, price: 35.00, image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=100", size: "", color: "#333" },
  ]

  return (
    <div className="page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Order Tracking" }]} />
        <h1>Track Order #{id || "1001"}</h1>
        <div className="tracking-layout">
          <div className="tracking-details">
            <div className="tracking-card">
              <h3>Delivery Information</h3>
              <p><strong>Shipping to:</strong> John Doe, 123 Main St, New York, NY 10001</p>
              <p><strong>Estimated delivery:</strong> Jun 16, 2026</p>
              <p><strong>Carrier:</strong> FedEx Express</p>
              <p><strong>Tracking ID:</strong> FX1234567890</p>
            </div>
            <div className="tracking-card">
              <h3>Order Items</h3>
              {items.map((item) => <OrderItem key={item.id} item={item} />)}
              <div className="tracking-total">
                <strong>Total: $149.99</strong>
              </div>
            </div>
          </div>
          <OrderTimeline />
        </div>
      </div>
    </div>
  )
}
