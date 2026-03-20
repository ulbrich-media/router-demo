import { createFileRoute, notFound } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getProductById } from '@/mock/products'
import { ProductDetailPage } from '@/pages/ProductDetailPage'

export const Route = createFileRoute('/products/$productId/')({
  component: ProductDetailRouteComponent,
})

function ProductDetailRouteComponent() {
  const { productId } = Route.useParams()
  const { data: product, isPending, error } = useQuery({
    queryKey: ['products', productId],
    queryFn: () => getProductById(productId),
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
        <span>Failed to load product details. Please try again later.</span>
      </div>
    )
  }

  if (!product) {
    throw notFound()
  }

  return <ProductDetailPage product={product} productId={productId} />
}
