import { createFileRoute, notFound } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import { getProductById } from '@/mock/products'
import { ProductEditPage } from '@/pages/ProductEditPage'

export const Route = createFileRoute('/_productDetail/products/$productId/edit')({
  component: ProductEditRouteComponent,
})

const productSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.number().positive('Price must be positive'),
  description: z.string().min(1, 'Description is required'),
  inStock: z.boolean(),
})

type ProductFormValues = z.infer<typeof productSchema>

function ProductEditRouteComponent() {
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
        <span>Failed to load product for editing. Please try again later.</span>
      </div>
    )
  }

  if (!product) {
    throw notFound()
  }

  const handleSubmit = async (data: ProductFormValues) => {
    // Simulate save — no real API yet
    await new Promise((resolve) => setTimeout(resolve, 600))
    console.log('Saved:', data)
  }

  return <ProductEditPage product={product} productId={productId} onSubmit={handleSubmit} />
}
