import { createFileRoute, notFound } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { getProductById } from '@/mock/products'
import {
  ProductEditPage,
  type ProductFormValues,
} from '@/pages/ProductEditPage'
import { NotFoundContent, ErrorContent } from '@/components/RouteStatus'
import { Route as ListRoute } from '../_productsList.products/index.tsx'

export const Route = createFileRoute(
  '/_productDetail/products/$productId/edit'
)({
  params: {
    parse: ({ productId: productIdRaw }) => {
      const productId = Number(productIdRaw)
      if (!Number.isInteger(productId) || productId <= 0) {
        throw new Error('Invalid ID')
      }
      return { productId }
    },
    stringify: ({ productId }) => ({ productId: `${productId}` }),
  },
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw notFound()
    }
  },
  loader: async ({ params: { productId }, context: { queryClient } }) => {
    const product = await queryClient.ensureQueryData({
      queryKey: ['products', productId],
      queryFn: () => getProductById(productId),
    })
    if (!product) throw notFound()
    return { product }
  },
  notFoundComponent: ProductEditNotFoundComponent,
  errorComponent: ProductEditErrorComponent,
  component: ProductEditRouteComponent,
})

function ProductEditRouteComponent() {
  const { product } = Route.useLoaderData()
  const { productId } = Route.useParams()

  const navigateToList = ListRoute.useNavigate()

  const handleSubmit = async (data: ProductFormValues) => {
    // Simulate save — no real API yet
    await new Promise((resolve) => setTimeout(resolve, 600))
    console.log('Saved:', data)
    navigateToList({})
  }

  return (
    <ProductEditPage
      product={product}
      productId={productId}
      onSubmit={handleSubmit}
    />
  )
}

function ProductEditNotFoundComponent() {
  return <NotFoundContent />
}

function ProductEditErrorComponent({ error }: ErrorComponentProps) {
  return <ErrorContent error={error} />
}
