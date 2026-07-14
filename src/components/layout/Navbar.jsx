import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useCart } from "../../context/CartContext"
import { useWishlist } from "../../context/WishlistContext"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { cartCount } = useCart()
  const { wishlist } = useWishlist()
  const location = useLocation()

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/categories", label: "Categories" },
    { path: "/cart", label: "Cart" },
    { path: "/wishlist", label: "Wishlist" },
    { path: "/dashboard", label: "Dashboard" },
  ]

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <i className="fas fa-store"></i> ShopVerse
        </Link>

        <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map((l) => (
            <Link key={l.path} to={l.path} className={`nav-link ${location.pathname === l.path ? "active" : ""}`} onClick={() => setMenuOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
            <i className="fas fa-search"></i>
          </button>
          <Link to="/wishlist" className="icon-btn badge-link">
            <i className="far fa-heart"></i>
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="icon-btn badge-link">
            <i className="fas fa-shopping-cart"></i>
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          <Link to="/dashboard" className="icon-btn">
            <i className="far fa-user"></i>
          </Link>
          <button className="icon-btn mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`}></i>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="search-bar">
          <div className="container">
            <div className="search-input-group">
              <i className="fas fa-search"></i>
              <input type="text" placeholder="Search products, categories..." autoFocus />
              <button className="btn btn-primary">Search</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
