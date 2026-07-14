export default function VendorEarnings() {
  return (
    <div className="vendor-earnings">
      <h3>Earnings Overview</h3>
      <div className="earnings-chart">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => (
          <div key={m} className="earnings-bar-group">
            <span>${[1200, 1800, 1500, 2100, 1900, 2400][i]}</span>
            <div className="earnings-bar" style={{ height: `${[50, 75, 62, 87, 79, 100][i]}%` }}></div>
            <span>{m}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
