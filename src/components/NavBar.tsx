import { Route as IndexRoute } from '@/routes/index'
import { Route as ProductsListRoute } from '@/routes/_productsList.products/index.tsx'
import { currentUser } from '@/mock/auth'
import { PackageSearchIcon} from "lucide-react";

export function NavBar() {
  return (
    <nav className="navbar bg-base-300 shadow-sm px-4">
      <div className="navbar-start">
        <IndexRoute.Link className="btn btn-ghost text-lg font-bold">
          Router Demo
        </IndexRoute.Link>
      </div>

      <div className="navbar-center hidden sm:flex">
        <ul className="menu menu-horizontal">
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
        </ul>
      </div>

    <div className="navbar-end">
        <div className="flex items-center gap-2">
            <div className="avatar avatar-placeholder">
                <div className="bg-accent text-accent-content w-8 rounded-full">
                    <span className="text-xs">{currentUser.name.charAt(0)}</span>
                </div>
            </div>
        </div>
    </div>
    </nav>
  )
}
