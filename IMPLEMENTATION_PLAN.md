# Implementation Plan for TanStack Router Patterns

This document outlines the comprehensive implementation plan to fulfill all patterns defined in `PATTERNS.md`.

## Current State Analysis

✅ **Already Implemented:**

- Basic route structure with file-based routing
- Separation of concerns (routes vs pages)
- Route-specific links and hooks
- Basic page components with props interfaces

❌ **Missing Patterns:**

- All 7 patterns from PATTERNS.md need to be implemented

---

## Pattern 1: URL-driven Filter and Search State

**Route:** `/products`

### Tasks:

1. **Add search params validation to products route**
   - Define search schema with `q`, `category`, `inStock` parameters
   - Use `validateSearch` in route definition

2. **Update ProductsPage component**
   - Add filter controls (search input, category dropdown, in-stock toggle)
   - Use search params for filtering, not local state
   - Filter products based on validated search params

3. **Update ProductsRouteComponent**
   - Pass search params to page component
   - Handle filtering logic in route or pass to page

4. **Add filter controls UI**
   - Search input for product name
   - Category dropdown/select
   - In-stock toggle switch
   - Clear filters button

### Files to modify:

- `src/routes/products/index.tsx`
- `src/pages/ProductsPage.tsx`
- `src/mock/products.ts` (add filtering utilities)

---

## Pattern 2: Validated Search Params with Zod

**Route:** `/products` (extends Pattern 1)

### Tasks:

1. **Create Zod schema for search params**
   - Define schema with defaults
   - Handle type coercion (string to boolean for `inStock`)

2. **Integrate schema with validateSearch**
   - Replace manual parsing with Zod validation
   - Ensure type safety throughout

3. **Update TypeScript interfaces**
   - Generate types from Zod schema
   - Update component prop types

### Files to modify:

- `src/routes/products/index.tsx`
- `src/pages/ProductsPage.tsx`

---

## Pattern 3: Dialog Managed by Route

**Route:** `/products/$productId` as modal overlay on `/products`

### Tasks:

1. **Restructure routes for modal behavior**
   - Create layout route for products
   - Make product detail a child route
   - Implement modal overlay when child is active

2. **Create ProductsLayoutPage**
   - Render products list
   - Conditional modal overlay for child routes
   - Handle backdrop clicks for navigation

3. **Update ProductDetailPage for modal**
   - Adapt styling for modal presentation
   - Add close button that navigates to parent

4. **Update navigation links**
   - Product cards link to modal route
   - Share URL functionality

### Files to create/modify:

- `src/routes/products.tsx` (layout route)
- `src/routes/products/index.tsx` (move to child)
- `src/routes/products/$productId.tsx` (modal child)
- `src/pages/ProductsLayoutPage.tsx`
- `src/pages/ProductDetailModalPage.tsx`

---

## Pattern 4: Navigation Blocker for Unsaved Changes

**Route:** `/products/$productId/edit`

### Tasks:

1. **Implement useBlocker in ProductEditPage**
   - Block navigation when form is dirty
   - Show confirmation dialog
   - Handle browser back button and tab close

2. **Create confirmation dialog component**
   - Modal dialog for unsaved changes warning
   - Confirm/cancel actions
   - Integrate with DaisyUI modal

3. **Update form submission handling**
   - Release blocker after successful save
   - Handle form reset after save

### Files to modify:

- `src/pages/ProductEditPage.tsx`
- `src/routes/products/$productId/edit.tsx`

### Files to create:

- `src/components/UnsavedChangesDialog.tsx`

---

## Pattern 5: Route-level Data Loading, Param Validation, and Auth

**Routes:** `/products/$productId`, `/products/$productId/edit`

### Tasks:

1. **Create mock authentication system**
   - Auth context and provider
   - Login/logout functionality
   - User session management

2. **Implement beforeLoad hooks**
   - Check authentication status
   - Redirect to login/home if unauthorized
   - Pass user data to components

3. **Implement loader hooks**
   - Move data fetching from components to loaders
   - Add param validation with Zod
   - Handle not found cases

4. **Add error and loading components**
   - Route-level error boundaries
   - Loading states at route level
   - Not found components

5. **Update page components**
   - Use `useLoaderData()` instead of useQuery
   - Remove loading states and error handling
   - Remove auth checks

### Files to create:

- `src/auth/AuthContext.tsx`
- `src/auth/AuthProvider.tsx`
- `src/components/LoginPage.tsx`
- `src/components/ErrorBoundary.tsx`
- `src/components/LoadingSpinner.tsx`
- `src/components/NotFoundComponent.tsx`

### Files to modify:

- `src/routes/products/$productId/index.tsx`
- `src/routes/products/$productId/edit.tsx`
- `src/pages/ProductDetailPage.tsx`
- `src/pages/ProductEditPage.tsx`
- `src/main.tsx` (add auth provider)

---

## Pattern 6: Type-safe Navigation

**Used throughout the app**

### Tasks:

1. **Audit and upgrade all navigation**
   - Ensure all `Link` components are route-specific
   - Update `useNavigate` calls to be type-safe
   - Add type-safe search param handling

2. **Demonstrate type safety**
   - Add examples of compile-time route validation
   - Show autocomplete in action
   - Document generated route tree usage

### Files to audit:

- All page components
- All route components
- Navigation components

---

## Pattern 7: Performance Patterns

**Applied globally**

### Tasks:

1. **Configure router for performance**
   - Set `defaultPreload: "intent"` in router config
   - Verify code splitting is working
   - Add preload demonstrations

2. **Implement parallel data loading**
   - Create nested routes with loaders
   - Demonstrate parallel execution
   - Add layout routes with their own loaders

3. **Add performance monitoring**
   - Network tab demonstrations
   - Bundle analysis setup
   - Performance metrics

### Files to modify:

- `src/main.tsx` (router configuration)
- Add layout routes with loaders

---

## Implementation Order

### Phase 1: Foundation (Patterns 5 & 6)

1. Implement authentication system
2. Add route-level loaders and validation
3. Ensure complete type-safe navigation

### Phase 2: URL State Management (Patterns 1 & 2)

1. Add search params to products route
2. Implement filtering with Zod validation
3. Create filter UI components

### Phase 3: Advanced UX (Patterns 3 & 4)

1. Implement modal routing system
2. Add navigation blocker for forms
3. Create confirmation dialogs

### Phase 4: Performance (Pattern 7)

1. Configure router performance settings
2. Add parallel loading demonstrations
3. Implement monitoring and analytics

---

## Success Criteria

Each pattern should demonstrate:

- ✅ **Working implementation** following the specification
- ✅ **Type safety** throughout the implementation
- ✅ **Good UX** with proper loading states and error handling
- ✅ **Documentation** with code examples
- ✅ **Tests** (optional but recommended)

## Estimated Timeline

- **Phase 1**: 3-4 hours (foundation setup)
- **Phase 2**: 2-3 hours (search and filtering)
- **Phase 3**: 4-5 hours (modal routing and navigation blocking)
- **Phase 4**: 2-3 hours (performance optimization)

**Total**: 11-15 hours of development time

---

## Notes

- Maintain separation of concerns throughout
- Keep route-specific patterns consistent
- Ensure all implementations work together cohesively
- Document each pattern thoroughly for future reference
