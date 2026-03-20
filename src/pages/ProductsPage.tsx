import { Route as ProductDetailRoute } from '@/routes/products/$productId/index'
import { Route as ProductEditRoute } from '@/routes/products/$productId/edit'
import { type Product } from '@/mock/products'

interface ProductsPageProps {
  products: Product[]
}

export function ProductsPage({ products }: ProductsPageProps) {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="card bg-base-200 shadow">
            <div className="card-body">
              <h2 className="card-title">{product.name}</h2>
              <p className="text-sm text-base-content/70">{product.category}</p>
              <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`badge ${product.inStock ? 'badge-success' : 'badge-error'}`}
                >
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
              <div className="card-actions">
                <ProductDetailRoute.Link
                  params={{ productId: product.id }}
                  className="btn btn-sm btn-outline"
                >
                  View
                </ProductDetailRoute.Link>
                <ProductEditRoute.Link
                  params={{ productId: product.id }}
                  className="btn btn-sm btn-ghost"
                >
                  Edit
                </ProductEditRoute.Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}