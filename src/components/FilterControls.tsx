import { Route as ProductsListRoute } from '@/routes/_productsList.products/index.tsx'
import { type ProductsSearch } from '@/routes/_productsList.products/route.tsx'
import { useState, useEffect } from 'react'

// Helper function to clean up search params - removes undefined, empty strings, and false values
function cleanSearchParams(search: Partial<ProductsSearch>): Partial<ProductsSearch> {
  const cleaned: Partial<ProductsSearch> = {}

  if (search.q && search.q.trim() !== '') {
    cleaned.q = search.q.trim()
  }

  if (search.category && search.category !== '') {
    cleaned.category = search.category
  }

  if (search.inStock === true) {
    cleaned.inStock = true
  }

  return cleaned
}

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
  const [searchText, setSearchText] = useState(search.q || '')

  // Update local search text when URL search param changes
  useEffect(() => {
    setSearchText(search.q || '')
  }, [search.q])

  // Debounced search function
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchText !== search.q) {
        const newSearch = cleanSearchParams({
          ...search,
          q: searchText || undefined,
        })
        navigate({
          search: newSearch,
          resetScroll: false,
        })
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchText, search, navigate])

  const handleCategoryChange = (category: string) => {
    const newSearch = cleanSearchParams({
      ...search,
      category: category || undefined,
    })
    navigate({
      search: newSearch,
      resetScroll: false,
    })
  }

  const handleInStockChange = (inStock: boolean) => {
    const newSearch = cleanSearchParams({
      ...search,
      inStock: inStock ? true : undefined,
    })
    navigate({
      search: newSearch,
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
    <div className="card bg-base-100 shadow-sm mb-6">
      <div className="card-body">
        <h2 className="card-title text-lg mb-4">Filter Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search Input */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Search</span>
            </label>
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="input input-bordered w-full"
            />
          </div>

          {/* Category Filter */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Category</span>
            </label>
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
          </div>

          {/* In Stock Filter */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Availability</span>
            </label>
            <div className="flex items-center space-x-4 pt-3">
              <label className="cursor-pointer label">
                <span className="label-text mr-2">In Stock Only</span>
                <input
                  type="checkbox"
                  className="toggle toggle-success"
                  checked={search.inStock || false}
                  onChange={(e) => handleInStockChange(e.target.checked)}
                />
              </label>
            </div>
          </div>

          {/* Clear Filters */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">&nbsp;</span>
            </label>
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="btn btn-ghost"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}