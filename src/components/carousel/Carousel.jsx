import { useState } from "react"

export default function Carousel({ items }) {
  const [current, setCurrent] = useState(0)
  const prev = () => setCurrent((c) => (c === 0 ? items.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === items.length - 1 ? 0 : c + 1))

  if (!items?.length) return null

  return (
    <div className="carousel">
      <button className="carousel-btn carousel-prev" onClick={prev}><i className="fas fa-chevron-left"></i></button>
      <div className="carousel-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {items.map((item, i) => (
          <div key={i} className="carousel-slide">
            {typeof item === "string" ? <img src={item} alt="" /> : item}
          </div>
        ))}
      </div>
      <button className="carousel-btn carousel-next" onClick={next}><i className="fas fa-chevron-right"></i></button>
      <div className="carousel-dots">
        {items.map((_, i) => (
          <button key={i} className={`dot ${i === current ? "active" : ""}`} onClick={() => setCurrent(i)}></button>
        ))}
      </div>
    </div>
  )
}
