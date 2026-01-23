import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState([]); // {id,name,price,image,qty}
  const clear = () => setItems([]);


  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const addItem = (product) => {
    setItems((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    open();
  };

  const inc = (id) =>
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: p.qty + 1 } : p)));

  const dec = (id) =>
    setItems((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: p.qty - 1 } : p))
        .filter((p) => p.qty > 0)
    );

  const remove = (id) => setItems((prev) => prev.filter((p) => p.id !== id));

  const count = items.reduce((sum, p) => sum + p.qty, 0);
  const subtotal = items.reduce((sum, p) => sum + p.qty * p.price, 0);

  const value = useMemo(
    () => ({ isOpen, open, close, items, addItem, inc, dec, remove, count, subtotal, clear }),
    [isOpen, items, count, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
