export default function AdminStatsCard({ icon, label, value, change, color }) {
  return (
    <div className="admin-stat-card" style={{ borderLeftColor: color }}>
      <i className={icon} style={{ color }}></i>
      <div>
        <span className="admin-stat-label">{label}</span>
        <strong className="admin-stat-value">{value}</strong>
        {change && <span className={`admin-stat-change ${change > 0 ? "up" : "down"}`}>{change > 0 ? "+" : ""}{change}%</span>}
      </div>
    </div>
  )
}
