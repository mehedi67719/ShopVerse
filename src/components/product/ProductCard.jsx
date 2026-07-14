import { Link } from "react-router-dom"
import { useWishlist } from "../../context/WishlistContext"
import { useCart } from "../../context/CartContext"
import Badge from "../common/Badge"
import Rating from "../common/Rating"
import PriceDisplay from "../common/PriceDisplay"

export default function ProductCard({ product }) {
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()
  const inWishlist = isInWishlist(product.id)

  return (
    <div className="product-card">
      <div className="product-card-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <Badge text={product.badge} variant={product.badge === "Sale" ? "danger" : product.badge === "New" ? "success" : "primary"} />
        <button className={`wishlist-btn ${inWishlist ? "active" : ""}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist">
          <i className={`fas fa-heart`}></i>
        </button>
      </div>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <Rating value={product.rating} count={product.reviews} />
        <PriceDisplay price={product.price} originalPrice={product.originalPrice} />
        <button className="btn btn-primary btn-block" onClick={() => addToCart(product)}>
          <i className="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>
  )
}
