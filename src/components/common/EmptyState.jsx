import { Link } from "react-router-dom"

export default function EmptyState({ icon = "fas fa-box-open", title = "Nothing here", message = "", actionLabel, actionLink }) {
  return (
    <div className="empty-state">
      <i className={icon}></i>
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {actionLabel && actionLink && <Link to={actionLink} className="btn btn-primary">{actionLabel}</Link>}
    </div>
  )
}
