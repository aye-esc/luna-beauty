export interface Product {
  id: string
  slug: string
  name: string
  brandId: string
  brand: string
  categoryId: string
  category: string
  categorySlug: string
  description: string
  image: string
  price: number
  stock: number
  rating: number
  reviewCount: number
  featured: boolean
  bestseller: boolean
  campaign: boolean
  originalPrice?: number
  discountPercent?: number
}

export interface CatalogCategory {
  id: string
  name: string
  slug: string
  productCount: number
}

export interface CatalogBrand {
  id: string
  name: string
  productCount: number
}

export interface Category extends CatalogCategory {}
export interface Brand extends CatalogBrand {}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Address {
  id: string
  userId: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
  postalCode: string
}

export interface User {
  id: string
  email: string
  displayName: string | null
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  /** Product ids copied at checkout for purchase-gated review rules. */
  purchasedProductIds?: string[]
  subtotal: number
  shippingCost?: number
  shippingMethod?: 'standard' | 'express'
  total?: number
  address: Address
  status: 'created' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  userId: string
  /** Missing on reviews saved before purchase verification was added. */
  orderId?: string
  rating: number
  title: string
  body: string
  createdAt: string
}

export interface Campaign {
  id: string
  title: string
  description: string
  productIds: string[]
  active: boolean
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  image: string
  link: string
}

export interface Pagination {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiResponse<T, M = unknown> {
  data: T
  meta?: M
  error?: string
}

export interface ApiList<T> extends ApiResponse<T[]> {
  data: T[]
  meta: Partial<Pagination> & { total: number; notice?: string }
}

export interface ApiProduct {
  data: Product
}

export interface SearchSuggestion {
  id: string
  name: string
  brand: string
  image: string
  price: number
}
