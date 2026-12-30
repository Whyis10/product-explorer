import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { useDebounce } from '../hooks/useDebounce'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const debouncedSearch = useDebounce(search, 500)

  useEffect(() => {
    let active = true
    fetch('https://dummyjson.com/products/category-list')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (active && Array.isArray(data)) setCategories(data)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    let url = 'https://dummyjson.com/products?limit=60'
    if (debouncedSearch.trim()) {
      url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
        debouncedSearch.trim()
      )}`
    } else if (selectedCategory !== 'all') {
      url = `https://dummyjson.com/products/category/${encodeURIComponent(
        selectedCategory
      )}`
    }

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        let list = data.products || []
        if (debouncedSearch.trim() && selectedCategory !== 'all') {
          list = list.filter((p) => p.category === selectedCategory)
        }
        setProducts(list)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError('Failed to load products. Please try again.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [debouncedSearch, selectedCategory])

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products (500ms debounce)..."
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 sm:max-w-sm"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-xl bg-slate-900" />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-6 text-center text-rose-300">
          {error}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="py-12 text-center text-slate-400">No matching products found.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  )
}
