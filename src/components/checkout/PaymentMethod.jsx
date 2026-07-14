import { useState } from "react"

export default function PaymentMethod() {
  const [method, setMethod] = useState("card")

  return (
    <div className="payment-methods">
      <label className={`payment-option ${method === "card" ? "active" : ""}`}>
        <input type="radio" name="payment" value="card" checked={method === "card"} onChange={() => setMethod("card")} />
        <i className="fas fa-credit-card"></i> Credit Card
      </label>
      <label className={`payment-option ${method === "paypal" ? "active" : ""}`}>
        <input type="radio" name="payment" value="paypal" checked={method === "paypal"} onChange={() => setMethod("paypal")} />
        <i className="fab fa-paypal"></i> PayPal
      </label>
      <label className={`payment-option ${method === "cod" ? "active" : ""}`}>
        <input type="radio" name="payment" value="cod" checked={method === "cod"} onChange={() => setMethod("cod")} />
        <i className="fas fa-money-bill"></i> Cash on Delivery
      </label>
      {method === "card" && (
        <div className="card-form">
          <input type="text" placeholder="Card Number" className="form-input" />
          <div className="form-row">
            <input type="text" placeholder="MM/YY" className="form-input" />
            <input type="text" placeholder="CVC" className="form-input" />
          </div>
          <input type="text" placeholder="Cardholder Name" className="form-input" />
        </div>
      )}
    </div>
  )
}
