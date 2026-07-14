import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext"

export default function CartSummary() {
  const { cartTotal, cart } = useCart()
  const shipping = cartTotal >= 50 ? 0 : 5.99
  const tax = cartTotal * 0.08

  if (!cart.length) return null

  return (
    <div className="cart-summary">
      <h3>Order Summary</h3>
      <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
      <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
      <div className="summary-row"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
      <div className="summary-divider"></div>
      <div className="summary-row summary-total"><span>Total</span><span>${(cartTotal + shipping + tax).toFixed(2)}</span></div>
      {shipping > 0 && <p className="summary-note">Add ${(50 - cartTotal).toFixed(2)} more for free shipping!</p>}
      <Link to="/checkout" className="btn btn-primary btn-block btn-lg">Proceed to Checkout</Link>
    </div>
  )
}
