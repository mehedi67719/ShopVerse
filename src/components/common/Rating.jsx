export default function Rating({ value, count }) {
  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <i key={star} className={`fas fa-star ${star <= Math.round(value) ? "star-filled" : "star-empty"}`}></i>
      ))}
      <span className="rating-count">({count})</span>
    </div>
  )
}
