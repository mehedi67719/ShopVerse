import { useCart } from "../../context/CartContext"
import QuantitySelector from "../common/QuantitySelector"

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart()

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="cart-item-meta">
          {item.color && <span>Color: <span style={{ backgroundColor: item.color, display: "inline-block", width: 14, height: 14, borderRadius: "50%", verticalAlign: "middle", marginLeft: 4 }}></span></span>}
          {item.size && <span>Size: {item.size}</span>}
        </p>
        <p className="cart-item-price">${item.price.toFixed(2)}</p>
        <QuantitySelector value={item.qty} onChange={(qty) => updateQty(item.id, item.size, item.color, qty)} />
      </div>
      <div className="cart-item-total">
        <p className="cart-total-price">${(item.price * item.qty).toFixed(2)}</p>
        <button className="icon-btn text-danger" onClick={() => removeFromCart(item)}><i className="fas fa-trash"></i></button>
      </div>
    </div>
  )
}
