import ReviewCard from "../review/ReviewCard"
import ReviewForm from "../review/ReviewForm"

const reviews = [
  { id: 1, name: "Alice M.", rating: 5, text: "Excellent quality! Highly recommend this product.", date: "2026-06-15" },
  { id: 2, name: "Bob K.", rating: 4, text: "Great value for the price. Would buy again.", date: "2026-06-10" },
  { id: 3, name: "Carol S.", rating: 5, text: "Fast shipping and perfect condition. Love it!", date: "2026-06-05" },
]

export default function ProductReviews() {
  return (
    <div className="product-reviews">
      <h3>Customer Reviews</h3>
      <ReviewForm />
      <div className="reviews-list">
        {reviews.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
    </div>
  )
}
