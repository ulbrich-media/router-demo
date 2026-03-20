import { Route as ProductsListRoute } from '@/routes/_productsList.products/index.tsx'

export function HomePage() {
  return (

      <div className="max-w-2xl mx-auto py-8">
          <h1 className="text-4xl font-bold">TanStack Router Demo</h1>
          <p className="py-6">
              A scaffold demonstrating TanStack Router patterns with React 19, Vite,
              DaisyUI, React Hook Form, Zod, and TanStack Query.
          </p>
          <ProductsListRoute.Link className="btn btn-primary">
              View Products
          </ProductsListRoute.Link>
      </div>
  )
}