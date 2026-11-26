import { createContext, useContext, useEffect, useMemo, useState } from "react";
import products from "../data/products";

const CartContext = createContext();
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);

const STORAGE_KEY = "halawet-baytna-cart";

export function CartProvider({ children }) {
  // The cart is saved in the browser so it survives page changes and refreshes
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const add = (id) =>
    setItems((prev) =>
      prev.some((i) => i.id === id)
        ? prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { id, qty: 1 }]
    );

  const decrease = (id) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0)
    );

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clear = () => setItems([]);

  // Merge the saved ids with the full product data
  const detailed = useMemo(
    () =>
      items
        .map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty }))
        .filter((i) => i.name),
    [items]
  );

  const total = detailed.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = detailed.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items: detailed, total, count, add, decrease, remove, clear,
        isOpen, openCart: () => setIsOpen(true), closeCart: () => setIsOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}