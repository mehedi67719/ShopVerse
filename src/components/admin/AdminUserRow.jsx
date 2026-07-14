export default function AdminUserRow({ user }) {
  return (
    <div className="admin-table-row">
      <div className="admin-user-info">
        <img src={user.avatar} alt="" className="admin-avatar" />
        <div>
          <strong>{user.name}</strong>
          <p className="text-muted">{user.email}</p>
        </div>
      </div>
      <span>{user.role}</span>
      <span className={`badge badge-${user.status === "Active" ? "success" : "danger"}`}>{user.status}</span>
      <span>{user.joined}</span>
      <div className="admin-actions">
        <button className="btn btn-outline btn-sm">Edit</button>
        <button className="btn btn-outline btn-sm text-danger">Ban</button>
      </div>
    </div>
  )
}
