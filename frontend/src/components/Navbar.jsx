import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const nav = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Shop' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { items } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-earth-100 bg-earth-50/90 backdrop-blur">
      <div className="container-pad flex h-20 items-center justify-between gap-4">
        <Link to="/" className="min-w-0 truncate font-display text-xl font-semibold text-earth-800 sm:text-2xl">Monish Handloom</Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `text-sm font-medium ${isActive ? 'text-vermilion' : 'text-earth-700 hover:text-vermilion'}`}>
              {item.label}
            </NavLink>
          ))}
          {user?.role === 'admin' && <NavLink to="/admin" className="text-sm font-medium text-earth-700 hover:text-vermilion">Admin</NavLink>}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/products" className="rounded-full p-2 hover:bg-earth-100" aria-label="Search"><Search size={20} /></Link>
          <Link to="/profile" className="rounded-full p-2 hover:bg-earth-100" aria-label="Profile"><User size={20} /></Link>
          <Link to="/products" className="rounded-full p-2 hover:bg-earth-100" aria-label="Wishlist"><Heart size={20} /></Link>
          <Link to="/cart" className="relative rounded-full p-2 hover:bg-earth-100" aria-label="Cart">
            <ShoppingBag size={20} />
            {items.length > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-vermilion px-1.5 text-xs text-white">{items.length}</span>}
          </Link>
          {user ? <button onClick={logout} className="btn-secondary py-2">Logout</button> : <Link to="/login" className="btn-primary py-2">Login</Link>}
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Open menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="border-t border-earth-100 bg-earth-50 p-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {[...nav, { to: '/cart', label: 'Cart' }, { to: user ? '/profile' : '/login', label: user ? 'Profile' : 'Login' }].map((item) => (
              <Link key={item.to} onClick={() => setOpen(false)} to={item.to} className="text-sm font-semibold text-earth-700">{item.label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
