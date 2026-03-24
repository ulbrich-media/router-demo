import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider, useAuth } from '@/auth/AuthContext'
import './index.css'
import { routeTree } from './routeTree.gen'
import { PageSpinner } from '@/components/RouteStatus.tsx'
import { applyTheme, getTheme } from '@/settings'

applyTheme(getTheme())

const queryClient = new QueryClient()

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  context: {
    queryClient,
    auth: { isAuthenticated: false, user: null }, // overridden at runtime via context prop
  },
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

function InnerApp() {
  const auth = useAuth()
  return (
    <RouterProvider
      router={router}
      context={{ queryClient, auth }}
      defaultPendingComponent={PageSpinner}
      defaultPendingMs={500}
      defaultPendingMinMs={200}
    />
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <InnerApp />
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
)
