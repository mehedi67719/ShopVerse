import { useCart } from "../../context/CartContext"

export default function CheckoutSummary() {
  const { cart, cartTotal } = useCart()
  const shipping = cartTotal >= 50 ? 0 : 5.99
  const tax = cartTotal * 0.08

  return (
    <div className="checkout-summary">
      <h3>Order Summary</h3>
      {cart.map((item) => (
        <div key={item.id + item.size + item.color} className="checkout-item">
          <img src={item.image} alt={item.name} />
          <div>
            <p>{item.name} <span>x{item.qty}</span></p>
            <p className="text-muted">{item.size && `Size: ${item.size}`} {item.color && `Color: ${item.color}`}</p>
          </div>
          <p>${(item.price * item.qty).toFixed(2)}</p>
        </div>
      ))}
      <div className="summary-divider"></div>
      <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
      <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
      <div className="summary-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
      <div className="summary-divider"></div>
      <div className="summary-row summary-total"><span>Total</span><span>${(cartTotal + shipping + tax).toFixed(2)}</span></div>
    </div>
  )
}
