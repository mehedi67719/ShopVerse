import { createContext, useContext, useReducer, useEffect } from "react"

const CartContext = createContext()

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.find((item) => item.id === action.payload.id && item.size === action.payload.size && item.color === action.payload.color)
      if (existing) {
        return state.map((item) => item.id === existing.id && item.size === existing.size && item.color === existing.color ? { ...item, qty: item.qty + 1 } : item)
      }
      return [...state, { ...action.payload, qty: 1 }]
    }
    case "REMOVE_FROM_CART":
      return state.filter((item) => !(item.id === action.payload.id && item.size === action.payload.size && item.color === action.payload.color))
    case "UPDATE_QTY":
      return state.map((item) => item.id === action.payload.id && item.size === action.payload.size && item.color === action.payload.color ? { ...item, qty: action.payload.qty } : item)
    case "CLEAR_CART":
      return []
    default:
      return state
  }
}

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, [], () => {
    const stored = localStorage.getItem("cart")
    return stored ? JSON.parse(stored) : []
  })

  useEffect(() => { localStorage.setItem("cart", JSON.stringify(cart)) }, [cart])

  const addToCart = (item) => dispatch({ type: "ADD_TO_CART", payload: item })
  const removeFromCart = (item) => dispatch({ type: "REMOVE_FROM_CART", payload: item })
  const updateQty = (id, size, color, qty) => dispatch({ type: "UPDATE_QTY", payload: { id, size, color, qty } })
  const clearCart = () => dispatch({ type: "CLEAR_CART" })
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount }}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
