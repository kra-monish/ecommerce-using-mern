import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('mh_cart') || '[]'));

  const sync = (next) => {
    setItems(next);
    localStorage.setItem('mh_cart', JSON.stringify(next));
  };

  const addItem = (product, quantity = 1) => {
    const exists = items.find((item) => item._id === product._id);
    const next = exists
      ? items.map((item) => (item._id === product._id ? { ...item, quantity: item.quantity + quantity } : item))
      : [...items, { ...product, quantity }];
    sync(next);
  };

  const updateQuantity = (id, quantity) => {
    sync(items.map((item) => (item._id === id ? { ...item, quantity: Math.max(1, quantity) } : item)));
  };

  const removeItem = (id) => sync(items.filter((item) => item._id !== id));
  const clearCart = () => sync([]);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = useMemo(
    () => ({ items, addItem, updateQuantity, removeItem, clearCart, subtotal }),
    [items, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
