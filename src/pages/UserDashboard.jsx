import Sidebar from "../components/layout/Sidebar"
import UserProfileCard from "../components/user/UserProfileCard"
import UserOrderList from "../components/user/UserOrderList"
import UserAddressCard from "../components/user/UserAddressCard"
import UserPaymentMethods from "../components/user/UserPaymentMethods"
import Tabs from "../components/common/Tabs"
import Breadcrumb from "../components/common/Breadcrumb"

const sidebarLinks = [
  { path: "/dashboard", label: "Dashboard", icon: "fas fa-th-large" },
  { path: "/dashboard/orders", label: "Orders", icon: "fas fa-shopping-bag" },
  { path: "/dashboard/addresses", label: "Addresses", icon: "fas fa-map-marker-alt" },
  { path: "/dashboard/payments", label: "Payments", icon: "fas fa-credit-card" },
  { path: "/wishlist", label: "Wishlist", icon: "far fa-heart" },
  { path: "/dashboard/settings", label: "Settings", icon: "fas fa-cog" },
]

export default function UserDashboard() {
  const tabs = [
    { label: "Overview", content: <div className="dashboard-grid"><UserProfileCard /><UserOrderList /></div> },
    { label: "Orders", content: <UserOrderList /> },
    { label: "Addresses", content: <UserAddressCard /> },
    { label: "Payments", content: <UserPaymentMethods /> },
  ]

  return (
    <div className="page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Dashboard" }]} />
        <div className="dashboard-layout">
          <Sidebar links={sidebarLinks} title="My Account" />
          <div className="dashboard-main">
            <h1>My Dashboard</h1>
            <Tabs tabs={tabs} />
          </div>
        </div>
      </div>
    </div>
  )
}
