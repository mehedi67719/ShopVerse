const methods = [
  { id: 1, type: "Visa", last4: "4242", exp: "06/28", default: true },
  { id: 2, type: "Mastercard", last4: "8888", exp: "12/27", default: false },
]

export default function UserPaymentMethods() {
  return (
    <div className="user-payments">
      <h3>Payment Methods</h3>
      {methods.map((m) => (
        <div key={m.id} className={`payment-card ${m.default ? "default" : ""}`}>
          <div>
            <i className={`fab fa-cc-${m.type.toLowerCase()}`}></i>
            <span>**** {m.last4} | Expires {m.exp}</span>
            {m.default && <span className="badge badge-primary">Default</span>}
          </div>
          <button className="btn btn-outline btn-sm">Edit</button>
        </div>
      ))}
      <button className="btn btn-outline"><i className="fas fa-plus"></i> Add Payment Method</button>
    </div>
  )
}
