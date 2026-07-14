export default function Badge({ text, variant = "primary" }) {
  if (!text) return null
  return <span className={`badge badge-${variant}`}>{text}</span>
}
