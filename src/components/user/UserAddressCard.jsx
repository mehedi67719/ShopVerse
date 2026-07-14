const addresses = [
  { id: 1, label: "Home", street: "123 Main St", city: "New York", state: "NY", zip: "10001", default: true },
  { id: 2, label: "Office", street: "456 Business Ave", city: "New York", state: "NY", zip: "10002", default: false },
]

export default function UserAddressCard() {
  return (
    <div className="user-addresses">
      <h3>My Addresses</h3>
      {addresses.map((a) => (
        <div key={a.id} className={`address-card ${a.default ? "default" : ""}`}>
          <div>
            <strong>{a.label}</strong> {a.default && <span className="badge badge-primary">Default</span>}
            <p>{a.street}, {a.city}, {a.state} {a.zip}</p>
          </div>
          <div className="address-actions">
            <button className="btn btn-outline btn-sm">Edit</button>
            <button className="btn btn-outline btn-sm text-danger">Delete</button>
          </div>
        </div>
      ))}
      <button className="btn btn-outline"><i className="fas fa-plus"></i> Add Address</button>
    </div>
  )
}
