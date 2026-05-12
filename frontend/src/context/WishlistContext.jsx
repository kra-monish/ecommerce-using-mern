import { createContext, useContext, useMemo, useState } from 'react';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [ids, setIds] = useState(() => JSON.parse(localStorage.getItem('mh_wishlist') || '[]'));

  const toggle = (id) => {
    const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
    setIds(next);
    localStorage.setItem('mh_wishlist', JSON.stringify(next));
  };

  const value = useMemo(() => ({ ids, toggle, isWished: (id) => ids.includes(id) }), [ids]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

export const useWishlist = () => useContext(WishlistContext);
