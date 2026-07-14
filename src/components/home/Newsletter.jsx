export default function Newsletter() {
  return (
    <section className="newsletter">
      <div className="container newsletter-content">
        <h2>Stay in the Loop</h2>
        <p>Subscribe for exclusive deals, new arrivals, and insider-only offers.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit" className="btn btn-primary">Subscribe</button>
        </form>
      </div>
    </section>
  )
}
