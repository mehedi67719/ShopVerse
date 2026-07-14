import { useState } from "react"

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null)
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div key={i} className={`accordion-item ${openIndex === i ? "open" : ""}`}>
          <button className="accordion-header" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
            <span>{item.title}</span>
            <i className={`fas fa-chevron-${openIndex === i ? "up" : "down"}`}></i>
          </button>
          {openIndex === i && <div className="accordion-body">{item.content}</div>}
        </div>
      ))}
    </div>
  )
}
