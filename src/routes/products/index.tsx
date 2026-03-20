import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getProducts } from '@/mock/products'
import { ProductsPage } from '@/pages/ProductsPage'

export const Route = createFileRoute('/products/')({
  component: ProductsRouteComponent,
})

function ProductsRouteComponent() {
  const { data: products, isPending, error } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  if (isPending) {
    return (
      <div className="flex justify-center py-12">
        <span className="loading loading-spinner loading-lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-error">
        <span>Failed to load products. Please try again later.</span>
      </div>
    )
  }

  if (!products) {
    return (
      <div className="alert alert-warning">
        <span>No products found.</span>
      </div>
    )
  }

  return <ProductsPage products={products} />
}
