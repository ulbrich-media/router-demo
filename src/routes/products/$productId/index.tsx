import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getProductById } from '@/mock/products'

export const Route = createFileRoute('/products/$productId/')({
  component: ProductDetailPage,
})

function ProductDetailPage() {
  const { productId } = Route.useParams()
  const { data: product, isPending } = useQuery({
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

  if (!product) {
    throw notFound()
  }

  return (
    <div className="max-w-xl">
      <div className="breadcrumbs text-sm mb-4">
        <ul>
          <li>
            <Link to="/products">Products</Link>
          </li>
          <li>{product.name}</li>
        </ul>
      </div>

      <div className="card bg-base-200 shadow">
        <div className="card-body gap-3">
          <h1 className="card-title text-2xl">{product.name}</h1>
          <div className="flex items-center gap-2">
            <span className="badge badge-outline">{product.category}</span>
            <span
              className={`badge ${product.inStock ? 'badge-success' : 'badge-error'}`}
            >
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
          <p className="text-base-content/80">{product.description}</p>
          <div className="card-actions mt-2">
            <Link
              to="/products/$productId/edit"
              params={{ productId }}
              className="btn btn-primary btn-sm"
            >
              Edit Product
            </Link>
            <Link to="/products" className="btn btn-ghost btn-sm">
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
