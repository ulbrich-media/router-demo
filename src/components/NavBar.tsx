import { Route as HomeRoute } from '@/routes/index.tsx'
import { Route as ProductsListRoute } from '@/routes/_productsList.products/index.tsx'
import { Route as LoginRoute } from '@/routes/login.tsx'
import { Route as SettingsRoute } from '@/routes/settings/index.tsx'
import { useAuth } from '@/auth/AuthContext'
import { useRouter } from '@tanstack/react-router'
import {
  PackageSearchIcon,
  LogInIcon,
  LogOutIcon,
  SettingsIcon,
  PalmtreeIcon,
} from 'lucide-react'
import { UserAvatar } from '@/components/UserAvatar'

export function NavBar() {
  const { isAuthenticated, user, logout } = useAuth()
  const router = useRouter()
  const navigateToHome = HomeRoute.useNavigate()

  function handleLogout() {
    logout()
    router.invalidate()
    navigateToHome({})
  }

  return (
    <nav className="navbar bg-base-300 shadow-sm px-4">
      <div className="navbar-start">
        <HomeRoute.Link className="btn btn-ghost text-lg font-bold">
          <PalmtreeIcon className="size-5 -mt-1" /> Router Demo
        </HomeRoute.Link>
      </div>

      <div className="navbar-center hidden sm:flex">
        <ul className="menu menu-horizontal gap-1">
          <li>
            <ProductsListRoute.Link
              activeProps={{
                className: 'menu-active',
              }}
            >
              <PackageSearchIcon className="size-4" />
              Products
              <span className="badge badge-xs badge-warning">NEW</span>
            </ProductsListRoute.Link>
          </li>
          <li>
            <SettingsRoute.Link
              activeProps={{
                className: 'menu-active',
              }}
            >
              <SettingsIcon className="size-4" /> Settings
            </SettingsRoute.Link>
          </li>
        </ul>
      </div>

      <div className="navbar-end">
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <>
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <UserAvatar name={user.name} />
                <span className="font-medium">{user.name}</span>
              </div>
              <button
                className="btn btn-ghost btn-sm gap-1"
                onClick={handleLogout}
              >
                <LogOutIcon className="size-4" />
                <span className="hidden sm:inline">Log out</span>
              </button>
            </>
          ) : (
            <LoginRoute.Link className="btn btn-primary btn-sm gap-1">
              <LogInIcon className="size-4" />
              Log in
            </LoginRoute.Link>
          )}
        </div>
      </div>
    </nav>
  )
}
