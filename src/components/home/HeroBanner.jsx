import { Link } from "react-router-dom"

export default function HeroBanner() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <span className="hero-tag">Summer Collection 2026</span>
          <h1>Discover Your <span className="highlight">Perfect Style</span></h1>
          <p>Shop the latest trends with exclusive deals and free shipping on orders over $50.</p>
          <div className="hero-actions">
            <Link to="/categories" className="btn btn-primary btn-lg">Shop Now <i className="fas fa-arrow-right"></i></Link>
            <Link to="/categories" className="btn btn-outline btn-lg">Explore</Link>
          </div>
          <div className="hero-stats">
            <div><strong>10K+</strong><span>Products</span></div>
            <div><strong>50K+</strong><span>Happy Customers</span></div>
            <div><strong>4.8</strong><span>Avg Rating</span></div>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" alt="Shopping" />
        </div>
      </div>
    </section>
  )
}
