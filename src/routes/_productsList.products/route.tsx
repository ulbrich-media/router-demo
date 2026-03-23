import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { z } from 'zod'
import {
  getProducts,
  filterProducts,
  getUniqueCategories,
} from '@/mock/products'
import { ProductsLayoutPage } from '@/pages/ProductsLayoutPage'

const productsSearchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  inStock: z.boolean().optional(),
})

export type ProductsSearch = z.infer<typeof productsSearchSchema>

export const Route = createFileRoute('/_productsList/products')({
  component: ProductsLayoutRouteComponent,
  validateSearch: productsSearchSchema,
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData({
      queryKey: ['products'],
      queryFn: getProducts,
    }),
})

function ProductsLayoutRouteComponent() {
  const search = Route.useSearch()
  const { data: allProducts } = useSuspenseQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  const {
    auth: { isAuthenticated },
  } = Route.useRouteContext()

  // Filter products based on search params
  const filteredProducts = filterProducts(allProducts, search)
  const availableCategories = getUniqueCategories(allProducts)

  return (
    <>
      {/* Products List - always rendered */}
      <ProductsLayoutPage
        products={filteredProducts}
        search={search}
        availableCategories={availableCategories}
        totalProducts={allProducts.length}
        showEditLink={isAuthenticated}
      />

      <Outlet />
    </>
  )
}
