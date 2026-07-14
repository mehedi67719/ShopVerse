import Sidebar from "../components/layout/Sidebar"
import VendorStats from "../components/vendor/VendorStats"
import VendorEarnings from "../components/vendor/VendorEarnings"
import VendorProductCard from "../components/vendor/VendorProductCard"
import VendorOrderRow from "../components/vendor/VendorOrderRow"
import { products } from "../data/products"
import Breadcrumb from "../components/common/Breadcrumb"

const sidebarLinks = [
  { path: "/vendor", label: "Dashboard", icon: "fas fa-th-large" },
  { path: "/vendor/products", label: "Products", icon: "fas fa-box" },
  { path: "/vendor/orders", label: "Orders", icon: "fas fa-shopping-bag" },
  { path: "/vendor/earnings", label: "Earnings", icon: "fas fa-dollar-sign" },
  { path: "/vendor/reviews", label: "Reviews", icon: "fas fa-star" },
  { path: "/vendor/settings", label: "Settings", icon: "fas fa-cog" },
]

const sampleOrders = [
  { id: 2001, customer: "Alice M.", date: "Jun 14", total: 79.99, status: "Delivered" },
  { id: 2002, customer: "Bob K.", date: "Jun 13", total: 129.99, status: "Shipped" },
  { id: 2003, customer: "Carol S.", date: "Jun 12", total: 44.99, status: "Processing" },
  { id: 2004, customer: "Dave L.", date: "Jun 11", total: 199.99, status: "Pending" },
]

export default function VendorDashboard() {
  return (
    <div className="page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Vendor Dashboard" }]} />
        <div className="dashboard-layout">
          <Sidebar links={sidebarLinks} title="Vendor Panel" />
          <div className="dashboard-main">
            <h1>Vendor Dashboard</h1>
            <VendorStats />
            <VendorEarnings />
            <h3>Recent Orders</h3>
            <div className="vendor-order-table">
              <div className="vendor-order-header">
                <span>Order</span><span>Customer</span><span>Date</span><span>Total</span><span>Status</span><span>Actions</span>
              </div>
              {sampleOrders.map((o) => <VendorOrderRow key={o.id} order={o} />)}
            </div>
            <h3>My Products</h3>
            <div className="vendor-product-grid">
              {products.slice(0, 4).map((p) => <VendorProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
