import { useState } from "react"

export default function Tabs({ tabs }) {
  const [active, setActive] = useState(0)
  return (
    <div className="tabs">
      <div className="tab-headers">
        {tabs.map((tab, i) => (
          <button key={i} className={`tab-header ${active === i ? "active" : ""}`} onClick={() => setActive(i)}>{tab.label}</button>
        ))}
      </div>
      <div className="tab-content">{tabs[active]?.content}</div>
    </div>
  )
}
