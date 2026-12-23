import { readFileSync } from 'node:fs'
import express, { type NextFunction, type Request, type Response } from 'express'

interface Product {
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

interface CatalogCategory {
  id: string
  name: string
  slug: string
  productCount: number
}

interface CatalogBrand {
  id: string
  name: string
  productCount: number
}

interface Catalog {
  notice: string
  currency: string
  brands: CatalogBrand[]
  categories: CatalogCategory[]
  products: Product[]
}

const catalog = JSON.parse(
  readFileSync(new URL('../data/catalog.json', import.meta.url), 'utf8').replace(/^\uFEFF/, '')
) as Catalog

const app = express()
const port = Number(process.env.API_PORT ?? 3001)
const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000'

app.use(express.json())

app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Access-Control-Allow-Origin', clientOrigin)
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    res.sendStatus(204)
    return
  }

  next()
})

function queryText(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() : undefined
}

function positiveInteger(value: unknown, fallback: number, maximum: number): number {
  const parsed = Number(queryText(value))
  return Number.isInteger(parsed) && parsed > 0 ? Math.min(parsed, maximum) : fallback
}

function optionalPrice(value: unknown): number | undefined {
  const parsed = Number(queryText(value))
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined
}

function sortProducts(products: Product[], sort: string | undefined): Product[] {
  if (sort === 'popular') return [...products].sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.reviewCount - a.reviewCount)
  if (sort === 'featured') return [...products].sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || Number(b.featured) - Number(a.featured) || b.reviewCount - a.reviewCount)
  if (sort === 'price-asc') return [...products].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return [...products].sort((a, b) => b.price - a.price)
  if (sort === 'rating') return [...products].sort((a, b) => b.rating - a.rating)
  if (sort === 'newest') return [...products].sort((a, b) => b.id.localeCompare(a.id))
  return products
}

function pricedProduct(product: Product): Product {
  if (!product.campaign) return product
  return { ...product, originalPrice: Math.round(product.price / 0.85), discountPercent: 15 }
}

function productListResponse(products: Product[], page: number, limit: number) {
  const start = (page - 1) * limit
  return {
    data: products.slice(start, start + limit).map(pricedProduct),
    meta: { total: products.length, page, limit, totalPages: Math.ceil(products.length / limit) }
  }
}

app.get('/health', (_req: Request, res: Response) => {
  res.json({ ok: true })
})

app.get('/products', (req: Request, res: Response) => {
  const category = queryText(req.query.category)
  const brand = queryText(req.query.brand)
  const ids = queryText(req.query.ids)?.split(',').filter(Boolean)
  const sort = queryText(req.query.sort)
  const minPrice = optionalPrice(req.query.minPrice)
  const maxPrice = optionalPrice(req.query.maxPrice)
  const page = positiveInteger(req.query.page, 1, 1000)
  const limit = positiveInteger(req.query.limit, 100, 100)
  let products = catalog.products.filter((product) =>
    (!ids || ids.includes(product.id)) &&
    (!category || product.categoryId === category || product.categorySlug === category) &&
    (!brand || product.brandId === brand) &&
    (minPrice === undefined || product.price >= minPrice) &&
    (maxPrice === undefined || product.price <= maxPrice)
  )
  products = sortProducts(products, sort)

  res.json(productListResponse(products, page, limit))
})

app.get('/products/:id/related', (req: Request, res: Response) => {
  const product = catalog.products.find((item) => item.id === req.params.id || item.slug === req.params.id)
  if (!product) {
    res.status(404).json({ error: 'Ürün bulunamadı.' })
    return
  }

  const related = catalog.products
    .filter((item) => item.id !== product.id && item.categoryId === product.categoryId)
    .slice(0, 8)
  res.json({ data: related.map(pricedProduct), meta: { total: related.length } })
})

app.get('/products/:id', (req: Request, res: Response) => {
  const product = catalog.products.find((item) => item.id === req.params.id || item.slug === req.params.id)
  if (!product) {
    res.status(404).json({ error: 'Ürün bulunamadı.' })
    return
  }

  res.json({ data: pricedProduct(product) })
})

app.get('/search', (req: Request, res: Response) => {
  const term = queryText(req.query.q)?.toLocaleLowerCase('tr-TR')
  if (!term) {
    res.status(400).json({ error: 'Arama için q parametresi gereklidir.' })
    return
  }

  const products = catalog.products.filter((product) =>
    `${product.name} ${product.brand} ${product.category} ${product.description}`
      .toLocaleLowerCase('tr-TR').includes(term)
  )
  const brand = queryText(req.query.brand)
  const category = queryText(req.query.category)
  const minPrice = optionalPrice(req.query.minPrice)
  const maxPrice = optionalPrice(req.query.maxPrice)
  const filtered = products.filter((product) =>
    (!brand || product.brandId === brand) &&
    (!category || product.categoryId === category || product.categorySlug === category) &&
    (minPrice === undefined || product.price >= minPrice) &&
    (maxPrice === undefined || product.price <= maxPrice)
  )
  const sorted = sortProducts(filtered, queryText(req.query.sort))
  const page = positiveInteger(req.query.page, 1, 1000)
  const limit = positiveInteger(req.query.limit, 20, 100)
  res.json(productListResponse(sorted, page, limit))
})

app.get('/categories', (_req: Request, res: Response) => {
  res.json({ data: catalog.categories, meta: { total: catalog.categories.length } })
})

app.get('/categories/:slug/products', (req: Request, res: Response) => {
  const category = catalog.categories.find((item) => item.slug === req.params.slug || item.id === req.params.slug)
  if (!category) {
    res.status(404).json({ error: 'Kategori bulunamadı.' })
    return
  }

  const products = catalog.products.filter((product) => product.categoryId === category.id)
  const page = positiveInteger(req.query.page, 1, 1000)
  const limit = positiveInteger(req.query.limit, 20, 100)
  res.json({ category, ...productListResponse(sortProducts(products, queryText(req.query.sort)), page, limit) })
})

app.get('/brands', (_req: Request, res: Response) => {
  res.json({ data: catalog.brands, meta: { total: catalog.brands.length } })
})

app.get('/brands/:brandId/products', (req: Request, res: Response) => {
  const brand = catalog.brands.find((item) => item.id === req.params.brandId)
  if (!brand) {
    res.status(404).json({ error: 'Marka bulunamadı.' })
    return
  }

  const products = catalog.products.filter((product) => product.brandId === brand.id)
  const page = positiveInteger(req.query.page, 1, 1000)
  const limit = positiveInteger(req.query.limit, 20, 100)
  res.json({ brand, ...productListResponse(sortProducts(products, queryText(req.query.sort)), page, limit) })
})

app.get('/campaigns', (_req: Request, res: Response) => {
  const products = catalog.products.filter((product) => product.campaign)
  res.json({
    data: products.map(pricedProduct),
    meta: { total: products.length, notice: catalog.notice }
  })
})

app.get('/featured', (_req: Request, res: Response) => {
  const products = catalog.products.filter((product) => product.featured)
  res.json({ data: products.map(pricedProduct), meta: { total: products.length } })
})

app.get('/new-arrivals', (_req: Request, res: Response) => {
  const products = [...catalog.products].slice(-12).reverse()
  res.json({ data: products.map(pricedProduct), meta: { total: products.length } })
})

app.get('/bestsellers', (_req: Request, res: Response) => {
  const products = catalog.products.filter((product) => product.bestseller)
    .sort((a, b) => b.reviewCount - a.reviewCount)
  res.json({ data: products.map(pricedProduct), meta: { total: products.length } })
})

app.listen(port, () => {
  console.log(`API http://localhost:${port}`)
})
