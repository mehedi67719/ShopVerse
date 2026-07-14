export const products = [
  { id: 1, name: "Wireless Bluetooth Headphones", price: 79.99, originalPrice: 129.99, rating: 4.5, reviews: 234, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300", category: "Electronics", badge: "Sale", colors: ["#000", "#fff", "#ddd"], sizes: [] },
  { id: 2, name: "Premium Cotton T-Shirt", price: 29.99, originalPrice: 49.99, rating: 4.2, reviews: 567, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300", category: "Fashion", badge: "New", colors: ["#333", "#fff", "#c0392b"], sizes: ["S", "M", "L", "XL"] },
  { id: 3, name: "Smart Fitness Watch", price: 199.99, originalPrice: 299.99, rating: 4.7, reviews: 890, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300", category: "Electronics", badge: "Hot", colors: ["#333", "#555", "#888"], sizes: [] },
  { id: 4, name: "Leather Crossbody Bag", price: 89.99, originalPrice: 149.99, rating: 4.4, reviews: 345, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300", category: "Fashion", badge: "", colors: ["#8B4513", "#000", "#A0522D"], sizes: [] },
  { id: 5, name: "Running Shoes Pro", price: 129.99, originalPrice: 189.99, rating: 4.6, reviews: 678, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300", category: "Sports", badge: "Sale", colors: ["#e74c3c", "#2c3e50", "#fff"], sizes: ["7", "8", "9", "10", "11", "12"] },
  { id: 6, name: "Organic Skincare Set", price: 54.99, originalPrice: 84.99, rating: 4.3, reviews: 456, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300", category: "Beauty", badge: "", colors: [], sizes: [] },
  { id: 7, name: "Stainless Steel Water Bottle", price: 24.99, originalPrice: 39.99, rating: 4.1, reviews: 1234, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300", category: "Home", badge: "Eco", colors: ["#3498db", "#e74c3c", "#2ecc71", "#333"], sizes: ["500ml", "750ml", "1L"] },
  { id: 8, name: "Wireless Charging Pad", price: 34.99, originalPrice: 49.99, rating: 4.0, reviews: 789, image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300", category: "Electronics", badge: "", colors: ["#000", "#fff"], sizes: [] },
  { id: 9, name: "Denim Jacket Classic", price: 89.99, originalPrice: 139.99, rating: 4.5, reviews: 234, image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=300", category: "Fashion", badge: "Trending", colors: ["#1565C0", "#37474F", "#4A148C"], sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 10, name: "Yoga Mat Premium", price: 44.99, originalPrice: 69.99, rating: 4.3, reviews: 567, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=300", category: "Sports", badge: "", colors: ["#9b59b6", "#2ecc71", "#e74c3c", "#3498db"], sizes: [] },
  { id: 11, name: "Mechanical Keyboard RGB", price: 149.99, originalPrice: 199.99, rating: 4.8, reviews: 1234, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300", category: "Electronics", badge: "Hot", colors: ["#000", "#fff"], sizes: [] },
  { id: 12, name: "Aviator Sunglasses", price: 59.99, originalPrice: 99.99, rating: 4.2, reviews: 345, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300", category: "Fashion", badge: "Sale", colors: ["#000", "#8B4513", "#C0C0C0"], sizes: [] },
  { id: 13, name: "Protein Powder Vanilla", price: 39.99, originalPrice: 54.99, rating: 4.4, reviews: 890, image: "https://images.unsplash.com/photo-1593095948071-474c5cc2c1cf?w=300", category: "Sports", badge: "", colors: [], sizes: ["1lb", "2lb", "5lb"] },
  { id: 14, name: "Scented Candle Collection", price: 34.99, originalPrice: 49.99, rating: 4.6, reviews: 456, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=300", category: "Home", badge: "Gift", colors: [], sizes: [] },
  { id: 15, name: "Bluetooth Speaker Portable", price: 69.99, originalPrice: 99.99, rating: 4.3, reviews: 678, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300", category: "Electronics", badge: "", colors: ["#e74c3c", "#2c3e50", "#3498db", "#000"], sizes: [] },
  { id: 16, name: "Cashmere Sweater", price: 119.99, originalPrice: 179.99, rating: 4.7, reviews: 234, image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=300", category: "Fashion", badge: "Premium", colors: ["#8B4513", "#2F4F4F", "#800020", "#DAA520"], sizes: ["S", "M", "L", "XL"] },
]

export const categories = [
  { id: 1, name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300", count: 45 },
  { id: 2, name: "Fashion", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300", count: 78 },
  { id: 3, name: "Sports", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300", count: 34 },
  { id: 4, name: "Beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300", count: 29 },
  { id: 5, name: "Home", image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=300", count: 52 },
  { id: 6, name: "Books", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300", count: 63 },
  { id: 7, name: "Toys", image: "https://images.unsplash.com/photo-1558877385-81a1c7e67d72?w=300", count: 41 },
  { id: 8, name: "Automotive", image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=300", count: 27 },
]
