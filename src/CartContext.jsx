import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)

  const add = (watch) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === watch.id)
      if (found) return prev.map((i) => (i.id === watch.id ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { ...watch, qty: 1 }]
    })
    setOpen(true)
  }

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id))

  const setQty = (id, qty) =>
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    )

  const clear = () => setItems([])

  const { count, total } = useMemo(
    () => ({
      count: items.reduce((s, i) => s + i.qty, 0),
      total: items.reduce((s, i) => s + i.qty * i.price, 0)
    }),
    [items]
  )

  const value = { items, add, remove, setQty, clear, count, total, open, setOpen }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
