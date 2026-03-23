import { Route as ProductsLayoutRoute } from '@/routes/_productsList.products/index.tsx'
import { Route as ProductEditRoute } from '@/routes/_productDetail.products/$productId.edit.tsx'
import { type Product } from '@/mock/products'
import { Modal } from '@/components/Modal.tsx'
import { BoxIcon, PencilIcon } from 'lucide-react'

interface ProductDetailModalPageProps {
  product: Product
  productId: number
  showEditLink: boolean
}

export function ProductDetailModalPage({
  product,
  productId,
  showEditLink,
}: ProductDetailModalPageProps) {
  const navigateToList = ProductsLayoutRoute.useNavigate()

  return (
    <Modal
      isOpen
      onClose={() =>
        navigateToList({
          search: (prev) => prev,
        })
      }
      size="lg"
    >
      <div>
        <h2 className="text-2xl font-bold mb-4">{product.name}</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Product Image Placeholder */}
          <div className="bg-base-200 rounded-lg aspect-square flex items-center justify-center">
            <BoxIcon className="opacity-20 size-24" />
          </div>

          {/* Product Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="badge badge-outline">{product.category}</span>
              <span
                className={`badge ${product.inStock ? 'badge-success' : 'badge-error'}`}
              >
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <div className="text-3xl font-bold text-primary">
              {product.price.toFixed(2)} EUR
            </div>

            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-base-content/80 leading-relaxed">
                {product.description}
              </p>
            </div>

            {showEditLink && (
              <div className="pt-4 space-y-3">
                <ProductEditRoute.Link
                  params={{ productId }}
                  className="btn btn-primary"
                >
                  <PencilIcon className="size-4" />
                  Edit Product
                </ProductEditRoute.Link>
              </div>
            )}
          </div>
        </div>

        {/* Additional Product Info */}
        <div className="mt-8 pt-6 border-t border-base-300">
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium">Product ID:</span>
              <div className="text-base-content/70">{product.id}</div>
            </div>
            <div>
              <span className="font-medium">Category:</span>
              <div className="text-base-content/70">{product.category}</div>
            </div>
            <div>
              <span className="font-medium">Availability:</span>
              <div className="text-base-content/70">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}
