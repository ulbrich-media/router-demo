import { createRootRouteWithContext, Outlet} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { NavBar } from '@/components/NavBar'
import type {QueryClient} from "@tanstack/react-query";
import type { AuthState } from '@/auth/AuthContext'

export interface CustomRouterContext {
    queryClient: QueryClient
    auth: AuthState
}

export const Route = createRootRouteWithContext<CustomRouterContext>()({
  component: RootLayout,
})

function RootLayout() {
  return (
    <>
      <NavBar />
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
      {import.meta.env.DEV && <TanStackRouterDevtools />}
    </>
  )
}
