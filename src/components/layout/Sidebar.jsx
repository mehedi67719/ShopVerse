import { Link, useLocation } from "react-router-dom"

export default function Sidebar({ links, title = "Navigation" }) {
  const location = useLocation()
  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">{title}</h3>
      <ul className="sidebar-links">
        {links.map((l) => (
          <li key={l.path}>
            <Link to={l.path} className={`sidebar-link ${location.pathname === l.path ? "active" : ""}`}>
              <i className={l.icon}></i> {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
