import AdminSidebar from "../components/admin/AdminSidebar"
import AdminStatsCard from "../components/admin/AdminStatsCard"
import AdminChart from "../components/admin/AdminChart"
import AdminUserRow from "../components/admin/AdminUserRow"
import AdminProductRow from "../components/admin/AdminProductRow"
import AdminOrderRow from "../components/admin/AdminOrderRow"
import { products } from "../data/products"
import Breadcrumb from "../components/common/Breadcrumb"

const adminStats = [
  { icon: "fas fa-users", label: "Total Users", value: "12,847", change: 12, color: "#3498db" },
  { icon: "fas fa-box", label: "Total Products", value: "1,234", change: 8, color: "#2ecc71" },
  { icon: "fas fa-shopping-bag", label: "Total Orders", value: "4,567", change: -3, color: "#e67e22" },
  { icon: "fas fa-dollar-sign", label: "Revenue", value: "$128,490", change: 15, color: "#9b59b6" },
]

const users = [
  { name: "Alice M.", email: "alice@example.com", role: "Customer", status: "Active", joined: "Jan 2026", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Bob K.", email: "bob@example.com", role: "Vendor", status: "Active", joined: "Feb 2026", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Carol S.", email: "carol@example.com", role: "Customer", status: "Suspended", joined: "Mar 2026", avatar: "https://randomuser.me/api/portraits/women/68.jpg" },
  { name: "Dave L.", email: "dave@example.com", role: "Vendor", status: "Active", joined: "Apr 2026", avatar: "https://randomuser.me/api/portraits/men/75.jpg" },
]

const orders = [
  { id: 3001, customer: "Alice M.", date: "Jun 14", total: 149.99, status: "Pending" },
  { id: 3002, customer: "Bob K.", date: "Jun 13", total: 89.99, status: "Shipped" },
  { id: 3003, customer: "Carol S.", date: "Jun 12", total: 234.50, status: "Delivered" },
  { id: 3004, customer: "Dave L.", date: "Jun 11", total: 44.99, status: "Cancelled" },
]

export default function AdminDashboard() {
  return (
    <div className="page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Admin Dashboard" }]} />
        <div className="admin-layout">
          <AdminSidebar />
          <div className="admin-main">
            <h1>Admin Dashboard</h1>
            <div className="admin-stats-grid">
              {adminStats.map((s, i) => <AdminStatsCard key={i} {...s} />)}
            </div>
            <AdminChart />

            <h3>Recent Users</h3>
            <div className="admin-table">
              <div className="admin-table-header">
                <span>User</span><span>Role</span><span>Status</span><span>Joined</span><span>Actions</span>
              </div>
              {users.map((u, i) => <AdminUserRow key={i} user={u} />)}
            </div>

            <h3>Recent Products</h3>
            <div className="admin-table">
              <div className="admin-table-header">
                <span>Product</span><span>Category</span><span>Price</span><span>Stock</span><span>Actions</span>
              </div>
              {products.slice(0, 4).map((p) => <AdminProductRow key={p.id} product={{ ...p, stock: 15 }} />)}
            </div>

            <h3>Recent Orders</h3>
            <div className="admin-table">
              <div className="admin-table-header">
                <span>Order</span><span>Customer</span><span>Date</span><span>Total</span><span>Status</span><span>Actions</span>
              </div>
              {orders.map((o) => <AdminOrderRow key={o.id} order={o} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
