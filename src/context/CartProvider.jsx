import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { CartContext } from './cart-context.js'
import { useCallback, useMemo } from 'react'

export function CartProvider ({children}) {
    //cart n orders survive refresh using useLocalStorage
    const [cart, setCart] = useLocalStorage('campuseats-cart', [])

    //total item count
    const count = cart.reduce((sum, line) => sum + line.qty, 0)

    //total price
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

    //add item or increment quantity if already exist
    const addToCart = useCallback((item) => {
      setCart((prev) => {
        const existing = prev.find((line) => line.item.id === item.id)
        if (existing) {
          return prev.map((line) =>
            (line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line))
        }
        return [...prev, { item, qty: 1 }]
      }) // new item is added to the cart array
    }, [setCart])

    //change quantity of specific item
    const changeQty = useCallback((itemId, delta) => {
        setCart((prev) => prev
          .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
          .filter((line) => line.qty > 0)) //remove items with qty <= 0
    }, [setCart])

    //remove item completely from cart
    const removeFromCart = useCallback((itemId) => {
        setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    }, [setCart])

    const clearCart = useCallback(() => {
      setCart([])
    }, [setCart])

    const value = useMemo(() => {
      const count = cart.reduce((sum, line) => sum + line.qty, 0)
      const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
      return { cart, count, total, addToCart, changeQty, removeFromCart, clearCart}
    }, [cart, addToCart, changeQty, removeFromCart, clearCart])

    return (
      <CartContext.Provider
      value = {value}>
        { children }
      </CartContext.Provider>
    )
}