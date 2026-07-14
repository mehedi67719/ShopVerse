import { useParams } from "react-router-dom"
import { products } from "../data/products"
import Breadcrumb from "../components/common/Breadcrumb"
import ProductImage from "../components/product/ProductImage"
import ProductInfo from "../components/product/ProductInfo"
import ProductReviews from "../components/product/ProductReviews"
import RelatedProducts from "../components/product/RelatedProducts"
import Tabs from "../components/common/Tabs"

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id)) || products[0]

  const tabs = [
    { label: "Description", content: <p>Experience premium quality with this carefully crafted {product.name.toLowerCase()}. Designed for comfort and durability, it's perfect for everyday use. Features include high-quality materials, ergonomic design, and modern styling. Whether you're at home, work, or on the go, this product delivers exceptional performance and style.</p> },
    { label: "Reviews", content: <ProductReviews /> },
    { label: "Shipping", content: <p>Free shipping on orders over $50. Standard delivery takes 3-5 business days. Express delivery available for an additional fee. 30-day hassle-free return policy.</p> },
  ]

  return (
    <div className="page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: product.category, path: "/categories" }, { label: product.name }]} />
        <div className="product-detail">
          <ProductImage images={[product.image, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600", "https://images.unsplash.com/photo-1546868871-af0de0ae72ca?w=600", "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600"]} />
          <ProductInfo product={product} />
        </div>
        <Tabs tabs={tabs} />
        <RelatedProducts category={product.category} excludeId={product.id} />
      </div>
    </div>
  )
}
