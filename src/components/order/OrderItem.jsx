export default function OrderItem({ item }) {
  return (
    <div className="order-item">
      <img src={item.image} alt={item.name} />
      <div className="order-item-info">
        <h4>{item.name}</h4>
        <p className="text-muted">{item.size && `Size: ${item.size}`} {item.color && `Color: ${item.color}`}</p>
        <p>Qty: {item.qty}</p>
      </div>
      <p className="order-item-price">${(item.price * item.qty).toFixed(2)}</p>
    </div>
  )
}
