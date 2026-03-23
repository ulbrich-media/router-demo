# Separation of Concerns Pattern

This project demonstrates a clean separation of concerns pattern for React applications using TanStack Router, where routes handle all infrastructure concerns and page components focus purely on UI rendering.

## Architecture Overview

```
Routes (Infrastructure)     →    Page Components (UI)
├── Data fetching                ├── Pure UI rendering
├── Loading states               ├── User interactions
├── Error handling               ├── Component composition
├── Data validation              └── Presentation logic
├── Business logic
└── State management
```

## Implementation Details

### 1. Route Components (`src/routes/`)

Routes act as **data coordinators** and handle:

- **Data Fetching**: Using TanStack Query for server state
- **Loading States**: Centralized loading UI management
- **Error Handling**: User-friendly error messages and fallbacks
- **Data Validation**: Ensuring data integrity before passing to pages
- **Business Logic**: Form handlers, API calls, side effects
- **Router Integration**: Params, navigation, route-specific concerns

```typescript
// Example: ProductDetailRouteComponent
function ProductDetailRouteComponent() {
  const { productId } = Route.useParams()
  const { data: product, isPending, error } = useQuery({
    queryKey: ['products', productId],
    queryFn: () => getProductById(productId),
  })

  // Handle all infrastructure concerns
  if (isPending) return <LoadingSpinner />
  if (error) return <ErrorAlert />
  if (!product) throw notFound()

  // Pass clean data to page component
  return <ProductDetailPage product={product} productId={productId} />
}
```

### 2. Page Components (`src/pages/`)

Pages are **pure UI components** that:

- **Assume Data Availability**: All props contain valid, ready-to-use data
- **Focus on Rendering**: No data fetching or state management
- **Handle Interactions**: User events that don't require side effects
- **Compose UI**: Layout, styling, and component composition
- **Are Testable**: Easy to test with mock props

```typescript
// Example: ProductDetailPage
interface ProductDetailPageProps {
  product: Product
  productId: string
}

export function ProductDetailPage({ product, productId }: ProductDetailPageProps) {
  return (
    <div className="max-w-xl">
      {/* Pure UI - no data fetching, just rendering */}
      <ProductBreadcrumbs product={product} />
      <ProductCard product={product} productId={productId} />
    </div>
  )
}
```

### 3. Props Interface Contracts

Each page component defines a clear interface:

```typescript
// Home page - no data dependencies
interface HomePageProps {}

// Products listing - requires products array
interface ProductsPageProps {
  products: Product[]
}

// Product detail - requires product and ID
interface ProductDetailPageProps {
  product: Product
  productId: string
}

// Product edit - requires product, ID, and submit handler
interface ProductEditPageProps {
  product: Product
  productId: string
  onSubmit: (data: ProductFormValues) => Promise<void>
}
```

## Benefits

### For Development

- **Clear Boundaries**: Easy to understand what each component is responsible for
- **Predictable Data Flow**: Routes prepare → Pages render
- **Reduced Coupling**: Pages don't depend on specific data sources
- **Easier Debugging**: Infrastructure and UI concerns are separated

### For Testing

- **Unit Testing**: Page components can be tested with mock props
- **Integration Testing**: Routes can be tested independently
- **Snapshot Testing**: UI components have predictable output
- **Mocking**: Easy to mock data for page component tests

### For Maintenance

- **Single Responsibility**: Each component has one clear purpose
- **Reusability**: Pages can be used with different data sources
- **Refactoring**: Infrastructure changes don't affect UI components
- **Code Organization**: Clear file structure and naming conventions

## File Structure

```
src/
├── routes/                    # Route components (infrastructure)
│   ├── index.tsx             # HomeRouteComponent → HomePage
│   ├── products/
│   │   ├── index.tsx         # ProductsRouteComponent → ProductsPage
│   │   └── $productId/
│   │       ├── index.tsx     # ProductDetailRouteComponent → ProductDetailPage
│   │       └── edit.tsx      # ProductEditRouteComponent → ProductEditPage
│   └── __root.tsx
├── pages/                     # Page components (UI)
│   ├── HomePage.tsx          # Pure UI component
│   ├── ProductsPage.tsx      # Renders products list
│   ├── ProductDetailPage.tsx # Shows product details
│   └── ProductEditPage.tsx   # Edit form UI
└── components/                # Shared UI components
    └── NavBar.tsx
```

## Route-Specific Patterns

### Prefer Route-Specific Links and Hooks

Instead of using generic `Link` components and router hooks, always use **route-specific** alternatives:

#### ❌ Generic (Avoid)

```typescript
import { Link, useParams } from '@tanstack/react-router'

// Generic link - string-based, error-prone
<Link to="/products">Products</Link>
<Link to="/products/$productId" params={{ productId: '123' }}>View Product</Link>

// Generic hooks
const params = useParams()
```

#### ✅ Route-Specific (Preferred)

```typescript
import { Route as ProductsIndexRoute } from '@/routes/products/index'
import { Route as ProductDetailRoute } from '@/routes/products/$productId/index'

// Route-specific links - type-safe, refactor-friendly
<ProductsIndexRoute.Link>Products</ProductsIndexRoute.Link>
<ProductDetailRoute.Link params={{ productId: '123' }}>View Product</ProductDetailRoute.Link>

// Route-specific hooks (in route components)
const { productId } = Route.useParams()
```

### Benefits of Route-Specific Patterns

1. **Type Safety**: TypeScript can validate route parameters and props
2. **Refactoring Safety**: Route path changes are automatically reflected
3. **Intellisense**: IDE can provide autocompletion for route parameters
4. **Explicit Dependencies**: Clear which routes a component depends on
5. **Compile-Time Validation**: Invalid routes fail at build time, not runtime

### Import Patterns

Always import routes with descriptive aliases:

```typescript
// Page components
import { Route as ProductsIndexRoute } from '@/routes/products/index'
import { Route as ProductDetailRoute } from '@/routes/products/$productId/index'
import { Route as ProductEditRoute } from '@/routes/products/$productId/edit'
import { Route as IndexRoute } from '@/routes/index'

// Then use route-specific links
<ProductsIndexRoute.Link>Back to Products</ProductsIndexRoute.Link>
<ProductEditRoute.Link params={{ productId }}>Edit</ProductEditRoute.Link>
```

## Implementation Guidelines

### Route Component Responsibilities

1. **Extract route parameters** using `Route.useParams()`
2. **Fetch data** with TanStack Query or other state managers
3. **Handle loading states** with appropriate UI
4. **Manage errors** with user-friendly messages
5. **Validate data** before passing to page components
6. **Implement business logic** like form submission handlers
7. **Pass clean, validated data** as props to page components

### Page Component Responsibilities

1. **Define clear props interfaces** for all required data
2. **Focus on UI rendering** and component composition
3. **Handle user interactions** that don't require side effects
4. **Maintain accessibility** and responsive design
5. **Keep components testable** with predictable prop interfaces
6. **Avoid direct data fetching** or external state management
7. **Use route-specific links** instead of generic Link components

### Naming Conventions

- Route components: `{Feature}RouteComponent`
- Page components: `{Feature}Page`
- Props interfaces: `{Feature}PageProps`

## Complete Example

### Route Component with Route-Specific Patterns

```typescript
// src/routes/products/$productId/index.tsx
import { createFileRoute, notFound } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getProductById } from '@/mock/products'
import { ProductDetailPage } from '@/pages/ProductDetailPage'

export const Route = createFileRoute('/products/$productId/')({
  component: ProductDetailRouteComponent,
})

function ProductDetailRouteComponent() {
  // Route-specific hook
  const { productId } = Route.useParams()
  const { data: product, isPending, error } = useQuery({
    queryKey: ['products', productId],
    queryFn: () => getProductById(productId),
  })

  // Handle all infrastructure concerns
  if (isPending) return <LoadingSpinner />
  if (error) return <ErrorAlert />
  if (!product) throw notFound()

  // Pass clean data to page component
  return <ProductDetailPage product={product} productId={productId} />
}
```

### Page Component with Route-Specific Links

```typescript
// src/pages/ProductDetailPage.tsx
import { Route as ProductsIndexRoute } from '@/routes/products/index'
import { Route as ProductEditRoute } from '@/routes/products/$productId/edit'
import { type Product } from '@/mock/products'

interface ProductDetailPageProps {
  product: Product
  productId: string
}

export function ProductDetailPage({ product, productId }: ProductDetailPageProps) {
  return (
    <div className="max-w-xl">
      <div className="breadcrumbs text-sm mb-4">
        <ul>
          <li>
            {/* Route-specific link - type-safe navigation */}
            <ProductsIndexRoute.Link>Products</ProductsIndexRoute.Link>
          </li>
          <li>{product.name}</li>
        </ul>
      </div>

      <div className="card bg-base-200 shadow">
        <div className="card-body gap-3">
          <h1 className="card-title text-2xl">{product.name}</h1>
          <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
          <p className="text-base-content/80">{product.description}</p>

          <div className="card-actions mt-2">
            {/* Route-specific link with parameters */}
            <ProductEditRoute.Link
              params={{ productId }}
              className="btn btn-primary btn-sm"
            >
              Edit Product
            </ProductEditRoute.Link>
            <ProductsIndexRoute.Link className="btn btn-ghost btn-sm">
              Back to Products
            </ProductsIndexRoute.Link>
          </div>
        </div>
      </div>
    </div>
  )
}
```

## Example Flow

1. **User navigates** to `/products/123`
2. **ProductDetailRouteComponent** extracts `productId` using `Route.useParams()`
3. **Route fetches data** using TanStack Query
4. **Route handles loading state** while data loads
5. **Route validates data** exists and is valid
6. **Route passes clean data** to `ProductDetailPage`
7. **Page renders UI** with guaranteed valid props and route-specific links
8. **User clicks route-specific links** for type-safe navigation
9. **User interactions** handled by page component or passed up as callbacks

This pattern ensures that:

- **Routes prepare the world** for page components with proper data and state management
- **Pages focus purely on presenting that world** to users with type-safe navigation
- **Route-specific patterns** provide compile-time safety and better developer experience
