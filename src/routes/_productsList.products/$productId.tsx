import { createFileRoute, notFound } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { getProductById } from '@/mock/products'
import { ProductDetailModalPage } from '@/pages/ProductDetailModalPage'

export const Route = createFileRoute('/_productsList/products/$productId')({
  params: {
    parse: ({productId: productIdRaw}) => {
      const productId = Number(productIdRaw);
      if (!Number.isInteger(productId) || productId <= 0) {
        throw new Error('Invalid ID');
      }
      return { productId }
    },
    stringify: ({ productId }) => ({ productId: `${productId}` }),
  },
  loader: async ({ params: { productId }, context: { queryClient } }) => {
    const product = await queryClient.ensureQueryData({
      queryKey: ['products', productId],
      queryFn: () => getProductById(productId),
    })
    if (!product) throw notFound()
    return { product }
  },
  notFoundComponent: ProductNotFoundComponent,
  errorComponent: ProductErrorComponent,
  component: ProductDetailModalRouteComponent,
})

function ProductDetailModalRouteComponent() {
  const { product } = Route.useLoaderData()
  const { productId } = Route.useParams()
  const { auth: { isAuthenticated }} = Route.useRouteContext()

  return <ProductDetailModalPage product={product} productId={productId} showEditLink={isAuthenticated} />
}

function ProductNotFoundComponent() {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="alert alert-warning max-w-sm">
        <span>Product not found.</span>
      </div>
    </div>
  )
}

function ProductErrorComponent({ error }: ErrorComponentProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="alert alert-error max-w-sm">
        <span>Failed to load product: {error.message}</span>
      </div>
    </div>
  )
}
