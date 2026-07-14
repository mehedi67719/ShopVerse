import { useState } from "react"

export default function ProductImage({ images }) {
  const [selected, setSelected] = useState(0)
  const allImages = images && images.length > 0 ? images : ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"]

  return (
    <div className="product-images">
      <div className="main-image">
        <img src={allImages[selected]} alt="Product" />
      </div>
      {allImages.length > 1 && (
        <div className="image-thumbnails">
          {allImages.map((img, i) => (
            <button key={i} className={`thumb ${i === selected ? "active" : ""}`} onClick={() => setSelected(i)}>
              <img src={img} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
