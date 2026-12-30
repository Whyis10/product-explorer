import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar({ onOpenCart }) {
  const { totalCount } = useCart()

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Link to="/" className="text-lg font-semibold tracking-tight text-white">
          Product<span className="text-cyan-400">Explorer</span>
        </Link>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-3.5 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
        >
          <span>Cart</span>
          <span className="rounded-full bg-slate-950 px-2 py-0.5 text-xs font-bold text-cyan-300">
            {totalCount}
          </span>
        </button>
      </div>
    </header>
  )
}
