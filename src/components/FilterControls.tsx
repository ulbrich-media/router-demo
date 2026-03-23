import { Route as ProductsListRoute } from '@/routes/_productsList.products/route.tsx'
import { type ProductsSearch } from '@/routes/_productsList.products/route.tsx'
import { useState, useEffect } from 'react'
import {EraserIcon} from "lucide-react";

interface FilterControlsProps {
  search: ProductsSearch
  availableCategories: string[]
  hasActiveFilters: boolean
}

export function FilterControls({
  search,
  availableCategories,
  hasActiveFilters,
}: FilterControlsProps) {
  const navigate = ProductsListRoute.useNavigate()
  const q = search.q ?? ''
  const [searchText, setSearchText] = useState(q)

  // Update local search text when URL search param changes
  useEffect(() => {
    setSearchText(q)
  }, [q])

  // Debounced search function
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchText !== q) {
        navigate({
          search: (prev) => ({...prev, q: searchText}),
          resetScroll: false,
        })
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchText, search, navigate])

  const handleCategoryChange = (category: string) => {
    navigate({
      search: (prev) => ({...prev, category: category || undefined}),
      resetScroll: false,
    })
  }

  const handleInStockChange = (inStock: boolean) => {
    navigate({
      search: (prev) => ({...prev, inStock: inStock ? true : undefined}),
      resetScroll: false,
    })
  }

  const handleClearFilters = () => {
    setSearchText('')
    navigate({
      search: {},
      resetScroll: false,
    })
  }

  return (
    <div className="card bg-base-300 shadow-sm mb-6">
      <div className="card-body">
        <h2 className="card-title">Filter Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Search Input */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Search</legend>
            <input
                type="text"
                className="input w-full"
                placeholder="Search products..."
                value={searchText ?? ''}
                onChange={(e) => setSearchText(e.target.value)} />
          </fieldset>

          {/* Category Filter */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Category</legend>
            <select
                className="select select-bordered w-full"
                value={search.category || ''}
                onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <option value="">All Categories</option>
              {availableCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
              ))}
            </select>
          </fieldset>

          {/* In Stock Filter */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Availability</legend>
            <label className="label pt-2">
              <input type="checkbox"
                     className="toggle toggle-success"
                     checked={search.inStock || false}
                     onChange={(e) => handleInStockChange(e.target.checked)} />
              In Stock Only
            </label>
          </fieldset>

          {/* Clear Filters */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">&nbsp;</legend>
            <div>
            {hasActiveFilters && (
                <button
                    onClick={handleClearFilters}
                    className="btn btn-ghost"
                >
                  <EraserIcon className="size-4"/>
                  Clear Filters
                </button>
            )}
            </div>
          </fieldset>
        </div>
      </div>
    </div>
  )
}