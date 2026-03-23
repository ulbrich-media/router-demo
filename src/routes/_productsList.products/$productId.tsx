import { createFileRoute, notFound } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { getProductById } from '@/mock/products'
import { ProductDetailModalPage } from '@/pages/ProductDetailModalPage'
import { Modal } from '@/components/Modal.tsx'
import { Route as ProductsLayoutRoute } from '@/routes/_productsList.products/index.tsx'
import { NotFoundContent, ErrorContent } from '@/components/RouteStatus'

export const Route = createFileRoute('/_productsList/products/$productId')({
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
  const {
    auth: { isAuthenticated },
  } = Route.useRouteContext()

  return (
    <ProductDetailModalPage
      product={product}
      productId={productId}
      showEditLink={isAuthenticated}
    />
  )
}

function ProductNotFoundComponent() {
  const navigateToList = ProductsLayoutRoute.useNavigate()

  return (
    <Modal isOpen onClose={() => navigateToList({ search: (prev) => prev })}>
      <NotFoundContent />
    </Modal>
  )
}

function ProductErrorComponent({ error }: ErrorComponentProps) {
  const navigateToList = ProductsLayoutRoute.useNavigate()

  return (
    <Modal isOpen onClose={() => navigateToList({ search: (prev) => prev })}>
      <ErrorContent error={error} />
    </Modal>
  )
}
