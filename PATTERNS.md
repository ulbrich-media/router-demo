# TanStack Router – Patterns Reference

This file describes each demo pattern in technical terms. It is intended as a reference for implementing the demo application.

---

## 1. URL-driven filter and search state

**Route:** `/products`

Use TanStack Router's `validateSearch` to define the shape of the search params for the products list. The component reads filters exclusively from search params — never from local state.

- Search params: `q` (string), `category` (string), `inStock` (boolean)
- Filtering happens in the component (or loader) based on validated params
- Filter controls update the URL via `useNavigate` or the `<Link>` component with `search` prop, not via `setState`
- Navigating back restores the exact filter state

**Goal:** Show that UI state useful in a URL should live in one.

---

## 2. Validated search params with Zod

**Route:** `/products` (extends pattern 1)

Define a Zod schema for the search params and pass it to `validateSearch`. This replaces manual param parsing in the component.

- Invalid or missing params fall back to schema defaults (e.g. `q` defaults to `""`, `inStock` defaults to `false`)
- The component receives fully typed, parsed values — not raw strings
- Tie this to a Zod schema that could realistically be shared with a form schema

**Goal:** Show that the URL is an input boundary and should be validated like one.

---

## 3. Nested routes with tab navigation

**Route:** `/settings`, `/settings/appearance`, `/settings/account`

Use a layout route (`/settings`) with an `<Outlet />` to share a common tab bar across child routes. Each tab corresponds to a real URL — the active tab is determined by the matched route, not by component state.

- The layout route renders the heading and tab nav; child routes render only their own content via `<Outlet />`
- Each tab is a route-specific `<Link>` with `activeProps` for the active style — no `useState` for active tab tracking
- The index tab uses `activeOptions={{ exact: true }}` to prevent matching on child routes
- Navigating directly to `/settings/appearance` opens the correct tab without any client-side coordination
- The browser back button and deep links work naturally

**Goal:** Show that tab navigation is just nested routing — the URL is the source of truth for which tab is open.

---

## 4. Dialog managed by a route

**Route:** `/products/$productId` rendered as a modal overlay on top of `/products`

Use TanStack Router's support for co-rendering parent and child routes to show a product detail dialog. The dialog is "open" when the child route is active, and "closed" when navigating back to `/products`.

- No `isOpen` state anywhere
- Opening the dialog is a `<Link to="/products/$productId">` navigation
- Closing is `navigate({ to: "/products" })`
- The URL can be shared and will open the dialog directly
- The browser back button closes the dialog naturally

**Goal:** Show that dialogs representing meaningful state deserve a URL.

---

## 5. Navigation blocker for unsaved changes

**Route:** `/products/$productId/edit`

Use TanStack Router's `useBlocker` hook to intercept navigation away from the edit form when there are unsaved changes.

- The blocker is active when `form.formState.isDirty` is true (React Hook Form)
- Navigating away (in-app or closing the tab) triggers a confirmation dialog
- On confirm, the navigation proceeds; on cancel, it is aborted
- The blocker is released after a successful form submission

**Goal:** Show that this common UX requirement can be handled declaratively at the route level.

---

## 6. Route-level data loading, param validation, and auth

**Routes:** `/products/$productId`, `/products/$productId/edit`

Use the `loader` and `beforeLoad` hooks at the route definition level to handle everything before the component renders.

- `beforeLoad`: check for an authenticated user (via mock auth); redirect to `/` if not authenticated
- `loader`: fetch the product by ID using the validated `$productId` param; throw a `notFound()` if the product does not exist
- The route file defines a `notFoundComponent` and an `errorComponent` to handle failure cases
- The page component receives the loaded product directly via `useLoaderData()` — no loading state, no null checks, no auth check

Also demonstrate the `params` validation option on the route to ensure `$productId` is a valid format before the loader even runs.

**Goal:** Show that the page component should be able to assume it has a valid ID, a loaded resource, and an authenticated user — because the router already enforced it.

---

## 7. Type-safe navigation

**Used throughout the app**

Demonstrate `<Link>` and `useNavigate` with full type safety from the generated route tree.

- Route paths and params are autocompleted and type-checked at compile time
- Passing a wrong param name or navigating to a non-existent route is a type error
- Show the generated `routeTree.gen.ts` briefly to illustrate where this comes from

**Goal:** Show that refactoring routes is safe, and broken links are caught before runtime.

---

## 8. Performance patterns

**Applied globally**

These require no extra architecture — they follow from correct usage of the router.

### Code splitting

Each file-based route is automatically code-split by the Vite plugin. Nothing to configure.

### Preloading

Set `defaultPreload: "intent"` in the router config. Routes begin loading their `loader` data and JS chunk when the user hovers or focuses a `<Link>`. Demonstrate by hovering a product link and observing the network tab.

### Parallel data loading

In a route tree with sibling or nested routes, each route's `loader` runs in parallel. Demonstrate with a layout route and a child route each having their own loader — both fire simultaneously.

**Goal:** Show that these are not optimizations to add later. They are the default behavior of a well-structured router setup.
