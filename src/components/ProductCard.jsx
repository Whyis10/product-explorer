import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addItem } = useCart()

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:border-slate-700">
      <Link to={`/product/${product.id}`} className="block aspect-[4/3] overflow-hidden bg-slate-950">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
          loading="lazy"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium uppercase tracking-wider text-cyan-400">
          {product.category}
        </span>
        <Link
          to={`/product/${product.id}`}
          className="mt-1 line-clamp-1 text-base font-semibold text-white hover:text-cyan-300"
        >
          {product.title}
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-slate-400">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-white">${product.price}</span>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-cyan-500 hover:text-slate-950"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
