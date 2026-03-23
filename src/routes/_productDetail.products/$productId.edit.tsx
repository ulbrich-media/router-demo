import { createFileRoute, notFound } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { z } from 'zod'
import { getProductById } from '@/mock/products'
import { ProductEditPage } from '@/pages/ProductEditPage'

const productFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.number().positive('Price must be positive'),
  description: z.string().min(1, 'Description is required'),
  inStock: z.boolean(),
})

type ProductFormValues = z.infer<typeof productFormSchema>

export const Route = createFileRoute('/_productDetail/products/$productId/edit')({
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

  const handleSubmit = async (data: ProductFormValues) => {
    // Simulate save — no real API yet
    await new Promise((resolve) => setTimeout(resolve, 600))
    console.log('Saved:', data)
  }

  return <ProductEditPage product={product} productId={productId} onSubmit={handleSubmit} />
}

function ProductEditNotFoundComponent() {
  return (
    <div className="max-w-lg">
      <div className="alert alert-warning">
        <span>Product not found. It may have been removed.</span>
      </div>
    </div>
  )
}

function ProductEditErrorComponent({ error }: ErrorComponentProps) {
  return (
    <div className="max-w-lg">
      <div className="alert alert-error">
        <span>Failed to load product for editing: {error.message}</span>
      </div>
    </div>
  )
}
