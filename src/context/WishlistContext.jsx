import { createContext, useContext, useReducer, useEffect } from "react"

const WishlistContext = createContext()

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_WISHLIST":
      return state.some((item) => item.id === action.payload.id) ? state.filter((item) => item.id !== action.payload.id) : [...state, action.payload]
    case "REMOVE_FROM_WISHLIST":
      return state.filter((item) => item.id !== action.payload.id)
    default:
      return state
  }
}

export const WishlistProvider = ({ children }) => {
  const [wishlist, dispatch] = useReducer(wishlistReducer, [], () => {
    const stored = localStorage.getItem("wishlist")
    return stored ? JSON.parse(stored) : []
  })

  useEffect(() => { localStorage.setItem("wishlist", JSON.stringify(wishlist)) }, [wishlist])

  const toggleWishlist = (item) => dispatch({ type: "TOGGLE_WISHLIST", payload: item })
  const removeFromWishlist = (item) => dispatch({ type: "REMOVE_FROM_WISHLIST", payload: item })
  const isInWishlist = (id) => wishlist.some((item) => item.id === id)

  return <WishlistContext.Provider value={{ wishlist, toggleWishlist, removeFromWishlist, isInWishlist }}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => useContext(WishlistContext)
