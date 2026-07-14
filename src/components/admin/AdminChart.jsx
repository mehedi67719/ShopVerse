export default function AdminChart() {
  return (
    <div className="admin-chart">
      <h3>Revenue Overview</h3>
      <div className="chart-bars">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => (
          <div key={m} className="chart-bar-group">
            <span>${[8400, 9200, 7800, 10500, 11200, 12800][i].toLocaleString()}</span>
            <div className="chart-bar" style={{ height: `${[65, 72, 61, 82, 87, 100][i]}%` }}></div>
            <span>{m}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
