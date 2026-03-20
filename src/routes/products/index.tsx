import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { z } from 'zod'
import { getProducts, filterProducts, getUniqueCategories } from '@/mock/products'
import { ProductsPage } from '@/pages/ProductsPage'

const productsSearchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  inStock: z.boolean().optional(),
})

export type ProductsSearch = z.infer<typeof productsSearchSchema>

export const Route = createFileRoute('/products/')({
  component: ProductsRouteComponent,
  validateSearch: productsSearchSchema,
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData({
      queryKey: ['products'],
      queryFn: getProducts,
    }),
})

function ProductsRouteComponent() {
  const search = Route.useSearch()
  const { data: allProducts } = useSuspenseQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  // Filter products based on search params
  const filteredProducts = filterProducts(allProducts, search)
  const availableCategories = getUniqueCategories(allProducts)

  return (
    <ProductsPage
      products={filteredProducts}
      search={search}
      availableCategories={availableCategories}
      totalProducts={allProducts.length}
    />
  )
}
