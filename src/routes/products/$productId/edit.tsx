import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { getProductById } from '@/mock/products'
import { useEffect } from 'react'

export const Route = createFileRoute('/products/$productId/edit')({
  component: ProductEditPage,
})

const productSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.number().positive('Price must be positive'),
  description: z.string().min(1, 'Description is required'),
  inStock: z.boolean(),
})

type ProductFormValues = z.infer<typeof productSchema>

function ProductEditPage() {
  const { productId } = Route.useParams()
  const { data: product, isPending } = useQuery({
    queryKey: ['products', productId],
    queryFn: () => getProductById(productId),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
  })

  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        category: product.category,
        price: product.price,
        description: product.description,
        inStock: product.inStock,
      })
    }
  }, [product, reset])

  if (isPending) {
    return (
      <div className="flex justify-center py-12">
        <span className="loading loading-spinner loading-lg" />
      </div>
    )
  }

  if (!product) {
    throw notFound()
  }

  const onSubmit = async (data: ProductFormValues) => {
    // Simulate save — no real API yet
    await new Promise((resolve) => setTimeout(resolve, 600))
    console.log('Saved:', data)
  }

  return (
    <div className="max-w-lg">
      <div className="breadcrumbs text-sm mb-4">
        <ul>
          <li>
            <Link to="/products">Products</Link>
          </li>
          <li>
            <Link to="/products/$productId" params={{ productId }}>
              {product.name}
            </Link>
          </li>
          <li>Edit</li>
        </ul>
      </div>

      <h1 className="text-2xl font-bold mb-6">Edit Product</h1>

      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="divider divider-start text-base-content/70">Product Information</div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Product Name</span>
              </label>
              <input
                type="text"
                placeholder="Enter product name"
                className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                {...register('name')}
              />
              {errors.name && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.name.message}</span>
                </label>
              )}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Category</span>
              </label>
              <input
                type="text"
                placeholder="Enter product category"
                className={`input input-bordered w-full ${errors.category ? 'input-error' : ''}`}
                {...register('category')}
              />
              {errors.category && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.category.message}</span>
                </label>
              )}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Description</span>
              </label>
              <textarea
                className={`textarea textarea-bordered w-full ${errors.description ? 'textarea-error' : ''}`}
                placeholder="Enter product description"
                rows={4}
                {...register('description')}
              />
              {errors.description && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.description.message}</span>
                </label>
              )}
            </div>

            <div className="divider divider-start text-base-content/70">Pricing & Availability</div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Price</span>
                <span className="label-text-alt">USD</span>
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                className={`input input-bordered w-full ${errors.price ? 'input-error' : ''}`}
                {...register('price', { valueAsNumber: true })}
              />
              {errors.price && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.price.message}</span>
                </label>
              )}
            </div>

            <div className="form-control">
              <label className="cursor-pointer label">
                <span className="label-text font-medium">Product Availability</span>
                <input
                  type="checkbox"
                  className="toggle toggle-success"
                  {...register('inStock')}
                />
              </label>
              <label className="label">
                <span className="label-text-alt text-base-content/60">
                  Toggle to mark product as in stock
                </span>
              </label>
            </div>

            <div className="card-actions justify-end pt-4">
              <Link
                to="/products/$productId"
                params={{ productId }}
                className="btn btn-ghost"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={!isDirty || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="loading loading-spinner loading-sm" />
                    Saving...
                  </>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
