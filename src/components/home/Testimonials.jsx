const testimonials = [
  { id: 1, name: "Sarah Johnson", role: "Verified Buyer", text: "Absolutely love the quality! The delivery was fast and the customer service was exceptional.", avatar: "https://randomuser.me/api/portraits/women/44.jpg", rating: 5 },
  { id: 2, name: "Michael Chen", role: "Verified Buyer", text: "Best online shopping experience. The product exceeded my expectations. Highly recommended!", avatar: "https://randomuser.me/api/portraits/men/32.jpg", rating: 5 },
  { id: 3, name: "Emily Davis", role: "Verified Buyer", text: "Great variety and affordable prices. I've been a loyal customer for years and never been disappointed.", avatar: "https://randomuser.me/api/portraits/women/68.jpg", rating: 4 },
]

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-subtitle">Testimonials</span>
            <h2>What Our Customers Say</h2>
          </div>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-stars">{Array(5).fill(0).map((_, i) => <i key={i} className={`fas fa-star ${i < t.rating ? "star-filled" : "star-empty"}`}></i>)}</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <img src={t.avatar} alt={t.name} />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
