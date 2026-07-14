export default function PriceDisplay({ price, originalPrice }) {
  return (
    <div className="price-display">
      <span className="current-price">${price.toFixed(2)}</span>
      {originalPrice && <span className="original-price">${originalPrice.toFixed(2)}</span>}
      {originalPrice && <span className="discount-badge">-{Math.round((1 - price / originalPrice) * 100)}%</span>}
    </div>
  )
}
