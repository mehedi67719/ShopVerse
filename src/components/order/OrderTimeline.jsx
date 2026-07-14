const steps = [
  { label: "Order Placed", date: "Jun 12, 2026", done: true },
  { label: "Payment Confirmed", date: "Jun 12, 2026", done: true },
  { label: "Processing", date: "Jun 13, 2026", done: true },
  { label: "Shipped", date: "Jun 14, 2026", done: true },
  { label: "Out for Delivery", date: "Jun 15, 2026", done: false },
  { label: "Delivered", date: "Expected Jun 16", done: false },
]

export default function OrderTimeline() {
  return (
    <div className="order-timeline">
      {steps.map((s, i) => (
        <div key={i} className={`timeline-step ${s.done ? "done" : "pending"}`}>
          <div className="timeline-dot">{s.done ? <i className="fas fa-check"></i> : i === steps.length - 1 ? <i className="fas fa-box"></i> : ""}</div>
          <div className="timeline-content">
            <p className="timeline-label">{s.label}</p>
            <p className="timeline-date">{s.date}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
