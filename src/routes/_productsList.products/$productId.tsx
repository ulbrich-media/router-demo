import { createFileRoute, notFound } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { getProductById } from '@/mock/products'
import { ProductDetailModalPage } from '@/pages/ProductDetailModalPage'

export const Route = createFileRoute('/_productsList/products/$productId')({
  component: ProductDetailModalRouteComponent,
  loader: ({ params: { productId }, context: { queryClient } }) =>
    queryClient.ensureQueryData({
      queryKey: ['products', productId],
      queryFn: () => getProductById(productId),
    }),
})

function ProductDetailModalRouteComponent() {
  const { productId } = Route.useParams()
  const { data: product } = useSuspenseQuery({
    queryKey: ['products', productId],
    queryFn: () => getProductById(productId),
  })

  if (!product) {
    throw notFound()
  }

  return <ProductDetailModalPage product={product} productId={productId} />
}
