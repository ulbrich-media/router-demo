import { createFileRoute, notFound } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { getProductById } from '@/mock/products'
import { ProductDetailModalPage } from '@/pages/ProductDetailModalPage'
import { Modal } from '@/components/Modal.tsx'
import { Route as ProductsLayoutRoute } from '@/routes/_productsList.products/index.tsx'
import { NotFoundContent, ErrorContent } from '@/components/RouteStatus'

export const Route = createFileRoute('/_productsList/products/$productId')({
  pendingComponent: ProductDetailModalPendingComponent,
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

function ProductDetailModalPendingComponent() {
  const navigateToList = ProductsLayoutRoute.useNavigate()

  return (
    <Modal
      isOpen
      onClose={() => navigateToList({ search: (prev) => prev })}
      size="lg"
    >
      <div>
        <div className="skeleton h-8 w-52 mb-4" />

        <div className="grid md:grid-cols-2 gap-6">
          <div className="skeleton aspect-square rounded-lg" />

          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="skeleton h-5 w-20 rounded-full" />
              <div className="skeleton h-5 w-20 rounded-full" />
            </div>
            <div className="skeleton h-9 w-36" />
            <div className="space-y-2 pt-1">
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-3/4" />
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-base-300">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="skeleton h-4 w-28" />
            <div className="skeleton h-4 w-28" />
            <div className="skeleton h-4 w-28" />
          </div>
        </div>
      </div>
    </Modal>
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
