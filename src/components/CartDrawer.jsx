import { useCart } from '../context/CartContext'

export default function CartDrawer({ isOpen, onClose }) {
  const { items, subtotal, updateQty, removeItem, clearCart } = useCart()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70">
      <aside className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-950 p-5 text-white">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            Close
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto py-4">
          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-400">
              Your cart is empty.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 p-3"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-14 w-14 rounded object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-slate-400">${item.price} each</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                      className="h-6 w-6 rounded bg-slate-800 text-xs hover:bg-slate-700"
                    >
                      -
                    </button>
                    <span className="text-xs font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                      className="h-6 w-6 rounded bg-slate-800 text-xs hover:bg-slate-700"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="ml-auto text-xs text-rose-400 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-slate-800 pt-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-slate-400">Subtotal</span>
            <span className="text-base font-bold">${subtotal.toFixed(2)}</span>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="w-full rounded-lg border border-slate-700 py-2 text-sm text-slate-300 hover:bg-slate-900"
            >
              Clear Cart
            </button>
          )}
        </div>
      </aside>
    </div>
  )
}
