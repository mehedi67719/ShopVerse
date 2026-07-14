export default function CouponCode() {
  return (
    <div className="coupon-section">
      <form onSubmit={(e) => e.preventDefault()}>
        <input type="text" placeholder="Enter coupon code" />
        <button type="submit" className="btn btn-outline">Apply</button>
      </form>
    </div>
  )
}
