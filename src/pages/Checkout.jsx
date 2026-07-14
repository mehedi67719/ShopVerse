import { useCart } from "../context/CartContext"
import CheckoutForm from "../components/checkout/CheckoutForm"
import CheckoutSummary from "../components/checkout/OrderSummary"
import EmptyState from "../components/common/EmptyState"
import Breadcrumb from "../components/common/Breadcrumb"

export default function Checkout() {
  const { cart } = useCart()

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Checkout" }]} />
          <EmptyState icon="fas fa-credit-card" title="Nothing to checkout" message="Add items to your cart first" actionLabel="Shop Now" actionLink="/categories" />
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Cart", path: "/cart" }, { label: "Checkout" }]} />
        <h1>Checkout</h1>
        <div className="checkout-layout">
          <CheckoutForm />
          <CheckoutSummary />
        </div>
      </div>
    </div>
  )
}
