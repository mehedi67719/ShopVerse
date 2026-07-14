import { useState } from "react"

export default function ReviewForm() {
  const [rating, setRating] = useState(0)
  const [text, setText] = useState("")

  return (
    <form className="review-form" onSubmit={(e) => { e.preventDefault(); setText(""); setRating(0) }}>
      <h4>Write a Review</h4>
      <div className="review-form-stars">
        {[1, 2, 3, 4, 5].map((s) => (
          <i key={s} className={`fas fa-star ${s <= rating ? "star-filled" : "star-empty"}`} onClick={() => setRating(s)}></i>
        ))}
      </div>
      <textarea className="form-input" placeholder="Share your thoughts..." value={text} onChange={(e) => setText(e.target.value)} rows={3}></textarea>
      <button type="submit" className="btn btn-primary" disabled={!rating || !text}>Submit Review</button>
    </form>
  )
}
