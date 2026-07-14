import { Link } from "react-router-dom"
import { useWishlist } from "../../context/WishlistContext"
import { useCart } from "../../context/CartContext"
import PriceDisplay from "../common/PriceDisplay"

export default function WishlistItem({ item }) {
  const { removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  return (
    <div className="wishlist-item">
      <div className="wishlist-item-image">
        <Link to={`/product/${item.id}`}><img src={item.image} alt={item.name} /></Link>
      </div>
      <div className="wishlist-item-details">
        <Link to={`/product/${item.id}`} className="wishlist-item-name">{item.name}</Link>
        <p className="wishlist-item-category">{item.category}</p>
        <PriceDisplay price={item.price} originalPrice={item.originalPrice} />
      </div>
      <div className="wishlist-item-actions">
        <button className="btn btn-primary btn-sm" onClick={() => { addToCart(item); removeFromWishlist(item) }}>
          <i className="fas fa-shopping-cart"></i> Move to Cart
        </button>
        <button className="icon-btn text-danger" onClick={() => removeFromWishlist(item)}>
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </div>
  )
}
