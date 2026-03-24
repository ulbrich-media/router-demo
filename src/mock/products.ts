import { getSlowMode } from '@/settings'
import type { ProductFormValues } from '@/pages/ProductEditPage.tsx'

export interface Product {
  id: number
  name: string
  category: string
  price: number
  description: string
  inStock: boolean
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 129.99,
    description:
      'A satisfying full-size mechanical keyboard with Cherry MX Brown switches and RGB backlighting.',
    inStock: true,
  },
  {
    id: 2,
    name: 'Ergonomic Mouse',
    category: 'Electronics',
    price: 59.99,
    description:
      'Wireless vertical ergonomic mouse designed to reduce wrist strain during long work sessions.',
    inStock: true,
  },
  {
    id: 3,
    name: 'Standing Desk Mat',
    category: 'Office',
    price: 44.95,
    description:
      'Anti-fatigue foam mat with beveled edges to keep you comfortable while standing at your desk.',
    inStock: false,
  },
  {
    id: 4,
    name: 'USB-C Hub',
    category: 'Electronics',
    price: 34.99,
    description:
      '7-in-1 USB-C hub with HDMI, USB-A, SD card reader, and 100W pass-through charging.',
    inStock: true,
  },
  {
    id: 5,
    name: 'Monitor Light Bar',
    category: 'Lighting',
    price: 39.0,
    description:
      'Screen-mounted LED light bar with auto-dimming and asymmetric lighting that avoids glare.',
    inStock: true,
  },
  {
    id: 6,
    name: 'Cable Management Kit',
    category: 'Office',
    price: 18.5,
    description:
      'Assorted cable clips, velcro ties, and a under-desk cable tray for a clean workspace.',
    inStock: false,
  },
]

const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, getSlowMode() ? ms * 10 : ms))

export async function getProducts(): Promise<Product[]> {
  await delay(400)
  return PRODUCTS
}

export async function getProductById(id: number): Promise<Product | null> {
  await delay(300)
  return PRODUCTS.find((p) => p.id === id) ?? null
}

export async function updateProduct(id: number, product: ProductFormValues) {
  await delay(600)
  console.log('Product updated', id, product)
  return true
}

export interface ProductFilters {
  q?: string
  category?: string
  inStock?: boolean
}

export function filterProducts(
  products: Product[],
  filters: ProductFilters
): Product[] {
  return products.filter((product) => {
    // Text search in name and description
    if (filters.q) {
      const query = filters.q.toLowerCase()
      const matchesText =
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      if (!matchesText) return false
    }

    // Category filter
    if (filters.category) {
      if (product.category !== filters.category) return false
    }

    // Stock status filter
    if (filters.inStock) {
      if (!product.inStock) return false
    }

    return true
  })
}

export function getUniqueCategories(products: Product[]): string[] {
  const categories = products.map((p) => p.category)
  return Array.from(new Set(categories)).sort()
}
