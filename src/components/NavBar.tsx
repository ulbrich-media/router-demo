import { Route as IndexRoute } from '@/routes/index'
import { Route as ProductsListRoute } from '@/routes/_productsList.products/index.tsx'
import { currentUser } from '@/mock/auth'

export function NavBar() {
  return (
    <nav className="navbar bg-base-300 shadow-sm px-4">
      <div className="navbar-start">
        <IndexRoute.Link className="btn btn-ghost text-lg font-bold">
          Router Demo
        </IndexRoute.Link>
      </div>

      <div className="navbar-center hidden sm:flex">
        <ul className="menu menu-horizontal px-1 gap-1">
          <li>
            <ProductsListRoute.Link
              className="[&.active]:font-semibold [&.active]:text-primary"
            >
              Products
            </ProductsListRoute.Link>
          </li>
        </ul>
      </div>

      <div className="navbar-end">
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-sm text-base-content/70">
            {currentUser.name}
          </span>
          <div className="avatar avatar-placeholder">
            <div className="bg-primary text-primary-content rounded-full w-8">
              <span className="text-xs">{currentUser.name.charAt(0)}</span>
            </div>
          </div>
          <span className="badge badge-outline badge-sm">{currentUser.role}</span>
        </div>
      </div>
    </nav>
  )
}
