import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: IndexPage,
})

function IndexPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">TanStack Router Demo</h1>
      <p className="text-base-content/70 mb-8">
        A scaffold demonstrating TanStack Router patterns with React 19, Vite,
        DaisyUI, React Hook Form, Zod, and TanStack Query.
      </p>

      <div className="grid gap-4">
        <div className="card bg-base-200 shadow">
          <div className="card-body">
            <h2 className="card-title">Products</h2>
            <p>Browse the product catalog, view details, and edit products.</p>
            <div className="card-actions">
              <Link to="/products" className="btn btn-primary">
                View Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
