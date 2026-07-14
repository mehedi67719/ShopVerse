export default function UserProfileCard({ user = { name: "John Doe", email: "john@example.com", phone: "+1 555-1234", joined: "Jan 2026", orders: 12, avatar: "https://randomuser.me/api/portraits/men/41.jpg" } }) {
  return (
    <div className="profile-card">
      <img src={user.avatar} alt={user.name} className="profile-avatar" />
      <h3>{user.name}</h3>
      <p className="text-muted">{user.email}</p>
      <div className="profile-stats">
        <div><strong>{user.orders}</strong><span>Orders</span></div>
        <div><strong>4</strong><span>Reviews</span></div>
        <div><strong>2</strong><span>Wishlist</span></div>
      </div>
    </div>
  )
}
