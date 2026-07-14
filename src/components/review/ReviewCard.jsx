export default function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <div className="review-header">
        <strong>{review.name}</strong>
        <div className="review-stars">
          {Array(5).fill(0).map((_, i) => <i key={i} className={`fas fa-star ${i < review.rating ? "star-filled" : "star-empty"}`}></i>)}
        </div>
        <span className="review-date">{review.date}</span>
      </div>
      <p>{review.text}</p>
    </div>
  )
}
