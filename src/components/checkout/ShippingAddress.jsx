export default function ShippingAddress() {
  return (
    <div className="shipping-form">
      <div className="form-row">
        <input type="text" placeholder="First Name" className="form-input" />
        <input type="text" placeholder="Last Name" className="form-input" />
      </div>
      <input type="text" placeholder="Address" className="form-input" />
      <input type="text" placeholder="Apartment, suite, etc." className="form-input" />
      <div className="form-row">
        <input type="text" placeholder="City" className="form-input" />
        <input type="text" placeholder="State" className="form-input" />
        <input type="text" placeholder="ZIP Code" className="form-input" />
      </div>
      <input type="tel" placeholder="Phone Number" className="form-input" />
    </div>
  )
}
