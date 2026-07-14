import { Link, useLocation } from "react-router-dom"

const links = [
  { path: "/admin", label: "Dashboard", icon: "fas fa-chart-pie" },
  { path: "/admin/users", label: "Users", icon: "fas fa-users" },
  { path: "/admin/products", label: "Products", icon: "fas fa-box" },
  { path: "/admin/orders", label: "Orders", icon: "fas fa-shopping-bag" },
  { path: "/admin/categories", label: "Categories", icon: "fas fa-tags" },
  { path: "/admin/reports", label: "Reports", icon: "fas fa-file-alt" },
  { path: "/admin/settings", label: "Settings", icon: "fas fa-cog" },
]

export default function AdminSidebar() {
  const location = useLocation()
  return (
    <aside className="admin-sidebar">
      <h3>Admin Panel</h3>
      <ul>
        {links.map((l) => (
          <li key={l.path}>
            <Link to={l.path} className={`admin-link ${location.pathname === l.path ? "active" : ""}`}>
              <i className={l.icon}></i> {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
