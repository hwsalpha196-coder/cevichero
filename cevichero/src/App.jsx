import { useState, useCallback } from 'react'
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import Menu      from './components/Menu'
import Pedido    from './components/Pedido'
import Nosotros  from './components/Nosotros'
import Contacto  from './components/Contacto'
import Footer    from './components/Footer'
import Toast     from './components/Toast'

export default function App() {
  const [cart, setCart] = useState({})          // { id: { ...producto, qty } }
  const [toast, setToast] = useState('')

  const showToast = (msg) => {
    setToast('')
    setTimeout(() => setToast(msg), 10)
  }

  const handleAdd = useCallback((producto) => {
    setCart(prev => ({
      ...prev,
      [producto.id]: prev[producto.id]
        ? { ...prev[producto.id], qty: prev[producto.id].qty + 1 }
        : { ...producto, qty: 1 }
    }))
    showToast(`✅ ${producto.nombre} agregado`)
  }, [])

  const handleChangeQty = useCallback((id, delta) => {
    setCart(prev => {
      const item = prev[id]
      if (!item) return prev
      const newQty = item.qty + delta
      if (newQty <= 0) {
        const next = { ...prev }
        delete next[id]
        return next
      }
      return { ...prev, [id]: { ...item, qty: newQty } }
    })
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <Menu onAdd={handleAdd} />
      <Pedido cart={cart} onChangeQty={handleChangeQty} />
      <Nosotros />
      <Contacto />
      <Footer />
      <Toast message={toast} />
    </>
  )
}
