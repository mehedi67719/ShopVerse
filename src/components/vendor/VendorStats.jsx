export default function VendorStats({ stats = { products: 34, orders: 128, revenue: 12450, rating: 4.6 } }) {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <i className="fas fa-box"></i>
        <div>
          <strong>{stats.products}</strong>
          <span>Products</span>
        </div>
      </div>
      <div className="stat-card">
        <i className="fas fa-shopping-bag"></i>
        <div>
          <strong>{stats.orders}</strong>
          <span>Orders</span>
        </div>
      </div>
      <div className="stat-card">
        <i className="fas fa-dollar-sign"></i>
        <div>
          <strong>${stats.revenue.toLocaleString()}</strong>
          <span>Revenue</span>
        </div>
      </div>
      <div className="stat-card">
        <i className="fas fa-star"></i>
        <div>
          <strong>{stats.rating}</strong>
          <span>Rating</span>
        </div>
      </div>
    </div>
  )
}
