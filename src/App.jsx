import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import CartDrawer from './components/CartDrawer'
import Navbar from './components/Navbar'
import { CartProvider } from './context/CartContext'
import ProductDetailPage from './pages/ProductDetailPage'
import ProductsPage from './pages/ProductsPage'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      <div className="min-h-screen bg-slate-950 text-white">
        <Navbar onOpenCart={() => setCartOpen(true)} />
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
        <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  )
}
