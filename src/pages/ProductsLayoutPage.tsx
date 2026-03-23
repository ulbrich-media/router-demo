import { Route as ProductDetailRoute } from '@/routes/_productsList.products/$productId.tsx'
import { Route as ProductEditRoute } from '@/routes/_productDetail.products/$productId.edit.tsx'
import { Route as ProductsLayoutRoute } from '@/routes/_productsList.products/route.tsx'
import { FilterControls } from '@/components/FilterControls'
import { type Product } from '@/mock/products'
import { type ProductsSearch } from '@/routes/_productsList.products/route.tsx'
import { BanIcon, EditIcon, EraserIcon, InfoIcon } from 'lucide-react'

interface ProductsLayoutPageProps {
  products: Product[]
  search: ProductsSearch
  availableCategories: string[]
  totalProducts: number
  showEditLink: boolean
}

export function ProductsLayoutPage({
  products,
  search,
  availableCategories,
  totalProducts,
  showEditLink,
}: ProductsLayoutPageProps) {
  const hasActiveFilters = !!search.q || !!search.category || !!search.inStock

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <div className="text-sm text-base-content/70">
          {hasActiveFilters ? (
            <span>
              Showing {products.length} of {totalProducts} products
            </span>
          ) : (
            <span>{totalProducts} products</span>
          )}
        </div>
      </div>

      {/* Filter Controls */}
      <FilterControls
        search={search}
        availableCategories={availableCategories}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-12">
          <BanIcon className="size-16 opacity-20 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-base-content/70 mb-4">
            {hasActiveFilters
              ? 'Try adjusting your filters to see more products.'
              : 'There are no products available right now.'}
          </p>
          {hasActiveFilters && (
            <ProductsLayoutRoute.Link search={{}} className="btn btn-primary">
              <EraserIcon className="size-4" />
              Clear Filters
            </ProductsLayoutRoute.Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div key={product.id} className="card bg-base-300 shadow">
              <div className="card-body">
                <h2 className="card-title">{product.name}</h2>
                <p className="text-sm text-base-content/70">
                  {product.category}
                </p>
                <p className="text-lg font-semibold">
                  {product.price.toFixed(2)} EUR
                </p>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`badge ${product.inStock ? 'badge-success' : 'badge-error'}`}
                  >
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                <div className="card-actions gap-4">
                  <ProductDetailRoute.Link
                    params={{ productId: product.id }}
                    search={search}
                    className="btn btn-sm btn-primary"
                  >
                    <InfoIcon className="size-4" />
                    View
                  </ProductDetailRoute.Link>
                  {showEditLink && (
                    <ProductEditRoute.Link
                      params={{ productId: product.id }}
                      className="btn btn-sm btn-primary btn-soft"
                    >
                      <EditIcon className="size-4" />
                      Edit
                    </ProductEditRoute.Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
