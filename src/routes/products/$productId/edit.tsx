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

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="form-control">
          <label className="label" htmlFor="name">
            <span className="label-text">Name</span>
          </label>
          <input
            id="name"
            className={`input input-bordered ${errors.name ? 'input-error' : ''}`}
            {...register('name')}
          />
          {errors.name && (
            <span className="label-text-alt text-error mt-1">{errors.name.message}</span>
          )}
        </div>

        <div className="form-control">
          <label className="label" htmlFor="category">
            <span className="label-text">Category</span>
          </label>
          <input
            id="category"
            className={`input input-bordered ${errors.category ? 'input-error' : ''}`}
            {...register('category')}
          />
          {errors.category && (
            <span className="label-text-alt text-error mt-1">{errors.category.message}</span>
          )}
        </div>

        <div className="form-control">
          <label className="label" htmlFor="price">
            <span className="label-text">Price</span>
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            className={`input input-bordered ${errors.price ? 'input-error' : ''}`}
            {...register('price', { valueAsNumber: true })}
          />
          {errors.price && (
            <span className="label-text-alt text-error mt-1">{errors.price.message}</span>
          )}
        </div>

        <div className="form-control">
          <label className="label" htmlFor="description">
            <span className="label-text">Description</span>
          </label>
          <textarea
            id="description"
            className={`textarea textarea-bordered ${errors.description ? 'textarea-error' : ''}`}
            rows={3}
            {...register('description')}
          />
          {errors.description && (
            <span className="label-text-alt text-error mt-1">{errors.description.message}</span>
          )}
        </div>

        <div className="form-control">
          <label className="label cursor-pointer justify-start gap-3" htmlFor="inStock">
            <input
              id="inStock"
              type="checkbox"
              className="toggle toggle-success"
              {...register('inStock')}
            />
            <span className="label-text">In Stock</span>
          </label>
        </div>

        <div className="flex gap-2 mt-2">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isDirty || isSubmitting}
          >
            {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : null}
            Save Changes
          </button>
          <Link
            to="/products/$productId"
            params={{ productId }}
            className="btn btn-ghost"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
