import OrderCard from "../order/OrderCard"

const sampleOrders = [
  { id: "1001", date: "Jun 12, 2026", status: "Delivered", total: 149.99, items: [{ name: "Wireless Headphones", qty: 1, price: 79.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100" }, { name: "Phone Case", qty: 2, price: 35, image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=100" }] },
  { id: "1002", date: "Jun 5, 2026", status: "Processing", total: 89.99, items: [{ name: "Running Shoes", qty: 1, price: 89.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100" }] },
  { id: "1003", date: "May 28, 2026", status: "Shipped", total: 234.50, items: [{ name: "Denim Jacket", qty: 1, price: 89.99, image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=100" }, { name: "Sunglasses", qty: 1, price: 59.99, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=100" }, { name: "Wallet", qty: 1, price: 84.52, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=100" }] },
]

export default function UserOrderList() {
  return (
    <div className="user-orders">
      <h3>My Orders</h3>
      {sampleOrders.map((o) => <OrderCard key={o.id} order={o} />)}
    </div>
  )
}
