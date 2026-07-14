import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4><i className="fas fa-store"></i> ShopVerse</h4>
            <p>Your premium destination for quality products at unbeatable prices. Shop with confidence.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/wishlist">Wishlist</Link>
          </div>
          <div className="footer-col">
            <h4>Customer Service</h4>
            <Link to="/track-order">Track Order</Link>
            <Link to="/returns">Returns & Exchanges</Link>
            <Link to="/shipping">Shipping Info</Link>
            <Link to="/faq">FAQ</Link>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <p><i className="fas fa-map-marker-alt"></i> 123 Commerce St, NY 10001</p>
            <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
            <p><i className="fas fa-envelope"></i> support@shopverse.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 ShopVerse. All rights reserved.</p>
          <div className="payment-icons">
            <i className="fab fa-cc-visa"></i>
            <i className="fab fa-cc-mastercard"></i>
            <i className="fab fa-cc-amex"></i>
            <i className="fab fa-cc-paypal"></i>
            <i className="fab fa-cc-apple-pay"></i>
          </div>
        </div>
      </div>
    </footer>
  )
}
