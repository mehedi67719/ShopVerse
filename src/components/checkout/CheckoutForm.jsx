import ShippingAddress from "./ShippingAddress"
import PaymentMethod from "./PaymentMethod"

export default function CheckoutForm() {
  return (
    <div className="checkout-form">
      <h2>Shipping Information</h2>
      <ShippingAddress />
      <h2>Payment Method</h2>
      <PaymentMethod />
      <button className="btn btn-primary btn-lg btn-block">Place Order</button>
    </div>
  )
}
