import { useState } from "react"
import { useCart } from "../../context/CartContext"
import { useWishlist } from "../../context/WishlistContext"
import Rating from "../common/Rating"
import PriceDisplay from "../common/PriceDisplay"
import QuantitySelector from "../common/QuantitySelector"
import SizeSelector from "./SizeSelector"
import ColorSelector from "./ColorSelector"

export default function ProductInfo({ product }) {
  const [qty, setQty] = useState(1)
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "")
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "")
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart({ ...product, size: selectedSize, color: selectedColor, qty })
  }

  return (
    <div className="product-info">
      <span className="product-category">{product.category}</span>
      <h1 className="product-title">{product.name}</h1>
      <Rating value={product.rating} count={product.reviews} />
      <PriceDisplay price={product.price} originalPrice={product.originalPrice} />
      <p className="product-description">
        Experience premium quality with this carefully crafted product. Designed for comfort and durability,
        it's perfect for everyday use. Features include high-quality materials, ergonomic design, and modern styling.
      </p>

      {product.colors?.length > 0 && <ColorSelector colors={product.colors} selected={selectedColor} onChange={setSelectedColor} />}
      {product.sizes?.length > 0 && <SizeSelector sizes={product.sizes} selected={selectedSize} onChange={setSelectedSize} />}

      <QuantitySelector value={qty} onChange={setQty} />
      <div className="product-actions">
        <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
          <i className="fas fa-shopping-cart"></i> Add to Cart
        </button>
        <button className={`btn btn-outline btn-lg ${inWishlist ? "active" : ""}`} onClick={() => toggleWishlist(product)}>
          <i className={`fas fa-heart`}></i>
        </button>
      </div>
      <div className="product-meta">
        <div><i className="fas fa-truck"></i> Free shipping over $50</div>
        <div><i className="fas fa-undo"></i> 30-day returns</div>
        <div><i className="fas fa-shield-alt"></i> Secure checkout</div>
      </div>
    </div>
  )
}
