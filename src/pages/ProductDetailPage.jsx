import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { addItem } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Product not found')
        return res.json()
      })
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return <p className="mx-auto max-w-5xl px-4 py-12 text-slate-400">Loading product...</p>
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12">
        <p className="text-rose-400">{error || 'Product unavailable.'}</p>
        <Link to="/" className="mt-4 inline-block text-cyan-400 hover:underline">
          Back to products
        </Link>
      </div>
    )
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <Link to="/" className="text-sm text-cyan-400 hover:underline">
        ← Back to products
      </Link>

      <div className="mt-6 grid gap-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:grid-cols-2">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="aspect-square w-full rounded-xl bg-slate-950 object-cover"
        />

        <div className="flex flex-col justify-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
            {product.category} · {product.brand || 'Generic'}
          </span>
          <h1 className="mt-2 text-2xl font-bold text-white">{product.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{product.description}</p>

          <div className="mt-6 flex items-center gap-4">
            <span className="text-3xl font-bold text-white">${product.price}</span>
            <span className="rounded bg-slate-800 px-2.5 py-1 text-xs text-slate-300">
              Rating: {product.rating} / 5
            </span>
          </div>

          <button
            type="button"
            onClick={() => addItem(product)}
            className="mt-6 w-fit rounded-lg bg-cyan-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  )
}
