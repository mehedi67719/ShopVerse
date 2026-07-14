import { useState, useEffect } from "react"

export default function Notification({ message, type = "success", onClose }) {
  const [visible, setVisible] = useState(true)
  useEffect(() => { const t = setTimeout(() => { setVisible(false); onClose?.() }, 3000); return () => clearTimeout(t) }, [onClose])
  if (!visible) return null
  return (
    <div className={`notification notification-${type}`}>
      <i className={`fas ${type === "success" ? "fa-check-circle" : type === "error" ? "fa-times-circle" : "fa-info-circle"}`}></i>
      <span>{message}</span>
      <button className="icon-btn" onClick={() => { setVisible(false); onClose?.() }}><i className="fas fa-times"></i></button>
    </div>
  )
}
