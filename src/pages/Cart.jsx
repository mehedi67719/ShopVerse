import { useCart } from "../context/CartContext"
import CartItem from "../components/cart/CartItem"
import CartSummary from "../components/cart/CartSummary"
import CouponCode from "../components/cart/CouponCode"
import EmptyState from "../components/common/EmptyState"
import Breadcrumb from "../components/common/Breadcrumb"

export default function Cart() {
  const { cart } = useCart()

  return (
    <div className="page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Cart" }]} />
        <h1>Shopping Cart</h1>
        {cart.length === 0 ? (
          <EmptyState icon="fas fa-shopping-cart" title="Your cart is empty" message="Start shopping to add items to your cart" actionLabel="Shop Now" actionLink="/categories" />
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              <CouponCode />
              {cart.map((item) => (
                <CartItem key={item.id + item.size + item.color} item={item} />
              ))}
            </div>
            <CartSummary />
          </div>
        )}
      </div>
    </div>
  )
}
