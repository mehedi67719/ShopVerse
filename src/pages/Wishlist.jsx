import { useWishlist } from "../context/WishlistContext"
import WishlistItem from "../components/wishlist/WishlistItem"
import EmptyState from "../components/common/EmptyState"
import Breadcrumb from "../components/common/Breadcrumb"

export default function Wishlist() {
  const { wishlist } = useWishlist()

  return (
    <div className="page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Wishlist" }]} />
        <h1>My Wishlist</h1>
        {wishlist.length === 0 ? (
          <EmptyState icon="far fa-heart" title="Your wishlist is empty" message="Save items you love to your wishlist" actionLabel="Explore Products" actionLink="/categories" />
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((item) => (
              <WishlistItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
