import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_productsList/products/')({
  component: ProductsIndexRouteComponent,
})

function ProductsIndexRouteComponent() {
  // This route renders nothing - the layout route handles all content
  // This exists only to provide the index route path for /products/
  return null
}
