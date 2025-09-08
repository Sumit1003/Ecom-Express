export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  description: string
  rating: number
  reviews: number
  inStock: boolean
  featured?: boolean
  trending?: boolean
}

export interface Category {
  id: string
  name: string
  image: string
  productCount: number
}

export const categories: Category[] = [
  {
    id: "electronics",
    name: "Electronics",
    image: "/modern-electronics.png",
    productCount: 156,
  },
  {
    id: "clothing",
    name: "Clothing",
    image: "/diverse-fashion-apparel.png",
    productCount: 243,
  },
  {
    id: "home",
    name: "Home & Garden",
    image: "/cozy-living-room.png",
    productCount: 89,
  },
  {
    id: "sports",
    name: "Sports & Fitness",
    image: "/sports-equipment-fitness-gear.jpg",
    productCount: 127,
  },
  {
    id: "books",
    name: "Books",
    image: "/books-library-reading.jpg",
    productCount: 312,
  },
  {
    id: "beauty",
    name: "Beauty & Health",
    image: "/beauty-cosmetics-skincare.jpg",
    productCount: 198,
  },
]

export const products: Product[] = [
  // Electronics
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    originalPrice: 99.99,
    image: "/wireless-bluetooth-headphones.jpg",
    category: "electronics",
    description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
    rating: 4.5,
    reviews: 128,
    inStock: true,
    featured: true,
  },
  {
    id: "2",
    name: "Smart Watch Series 5",
    price: 299.99,
    image: "/modern-smartwatch-fitness-tracker.jpg",
    category: "electronics",
    description: "Advanced fitness tracking, heart rate monitoring, and smartphone integration.",
    rating: 4.7,
    reviews: 89,
    inStock: true,
    trending: true,
  },
  {
    id: "3",
    name: "4K Webcam Pro",
    price: 149.99,
    originalPrice: 199.99,
    image: "/4k-webcam-professional-streaming.jpg",
    category: "electronics",
    description: "Ultra HD webcam perfect for streaming, video calls, and content creation.",
    rating: 4.3,
    reviews: 67,
    inStock: true,
  },

  // Clothing
  {
    id: "4",
    name: "Premium Cotton T-Shirt",
    price: 24.99,
    image: "/premium-cotton-t-shirt-casual-wear.jpg",
    category: "clothing",
    description: "Soft, breathable cotton t-shirt in various colors. Perfect for everyday wear.",
    rating: 4.4,
    reviews: 156,
    inStock: true,
    featured: true,
  },
  {
    id: "5",
    name: "Denim Jacket Classic",
    price: 89.99,
    originalPrice: 120.0,
    image: "/classic-denim-jacket-fashion.jpg",
    category: "clothing",
    description: "Timeless denim jacket with a modern fit. A wardrobe essential.",
    rating: 4.6,
    reviews: 92,
    inStock: true,
  },
  {
    id: "6",
    name: "Running Sneakers Pro",
    price: 129.99,
    image: "/professional-running-sneakers-athletic.jpg",
    category: "clothing",
    description: "High-performance running shoes with advanced cushioning technology.",
    rating: 4.8,
    reviews: 203,
    inStock: true,
    trending: true,
  },

  // Home & Garden
  {
    id: "7",
    name: "Modern Table Lamp",
    price: 45.99,
    image: "/modern-minimalist-table-lamp.jpg",
    category: "home",
    description: "Sleek LED table lamp with adjustable brightness and USB charging port.",
    rating: 4.2,
    reviews: 74,
    inStock: true,
  },
  {
    id: "8",
    name: "Ceramic Plant Pot Set",
    price: 32.99,
    originalPrice: 45.99,
    image: "/ceramic-plant-pots-home-decor.jpg",
    category: "home",
    description: "Set of 3 elegant ceramic plant pots perfect for indoor plants.",
    rating: 4.5,
    reviews: 118,
    inStock: true,
    featured: true,
  },

  // Sports & Fitness
  {
    id: "9",
    name: "Yoga Mat Premium",
    price: 39.99,
    image: "/premium-yoga-mat-fitness-exercise.jpg",
    category: "sports",
    description: "Non-slip yoga mat with extra cushioning for comfortable workouts.",
    rating: 4.6,
    reviews: 145,
    inStock: true,
  },
  {
    id: "10",
    name: "Resistance Bands Set",
    price: 19.99,
    originalPrice: 29.99,
    image: "/resistance-bands.png",
    category: "sports",
    description: "Complete set of resistance bands for strength training and rehabilitation.",
    rating: 4.4,
    reviews: 87,
    inStock: true,
    trending: true,
  },

  // Books
  {
    id: "11",
    name: "The Art of Programming",
    price: 34.99,
    image: "/programming-book-computer-science.jpg",
    category: "books",
    description: "Comprehensive guide to modern programming techniques and best practices.",
    rating: 4.7,
    reviews: 234,
    inStock: true,
  },
  {
    id: "12",
    name: "Mindfulness & Meditation",
    price: 16.99,
    originalPrice: 22.99,
    image: "/mindfulness-meditation-self-help-book.jpg",
    category: "books",
    description: "A practical guide to mindfulness and meditation for daily life.",
    rating: 4.5,
    reviews: 167,
    inStock: true,
    featured: true,
  },

  // Beauty & Health
  {
    id: "13",
    name: "Vitamin C Serum",
    price: 28.99,
    image: "/vitamin-c-serum-skincare-beauty.jpg",
    category: "beauty",
    description: "Brightening vitamin C serum for radiant, healthy-looking skin.",
    rating: 4.3,
    reviews: 198,
    inStock: true,
  },
  {
    id: "14",
    name: "Essential Oil Diffuser",
    price: 49.99,
    originalPrice: 69.99,
    image: "/essential-oil-diffuser-aromatherapy.jpg",
    category: "beauty",
    description: "Ultrasonic essential oil diffuser with LED lighting and timer function.",
    rating: 4.6,
    reviews: 142,
    inStock: true,
    trending: true,
  },
]

export const recentSearches = ["wireless headphones", "running shoes", "yoga mat", "coffee maker", "smartphone case"]

export const getFeaturedProducts = () => products.filter((p) => p.featured)
export const getTrendingProducts = () => products.filter((p) => p.trending)
export const getProductsByCategory = (categoryId: string) => products.filter((p) => p.category === categoryId)
export const getProductById = (id: string) => products.find((p) => p.id === id)
export const searchProducts = (query: string) =>
  products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()),
  )
