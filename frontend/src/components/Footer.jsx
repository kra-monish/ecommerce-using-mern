import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-earth-800 text-earth-50">
      <div className="container-pad grid gap-8 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <h2 className="font-display text-3xl">Monish Handloom</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-earth-100">
            Premium handwoven sarees, dupattas, and home linens rooted in Indian craft and made for modern living.
          </p>
        </div>
        <div>
          <h3 className="font-semibold">Shop</h3>
          <div className="mt-4 flex flex-col gap-2 text-sm text-earth-100">
            <Link to="/products">All products</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/profile">Orders</Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-earth-100">
            <p className="flex gap-2"><MapPin size={18} /> Chennai, India</p>
            <p className="flex gap-2"><Phone size={18} /> +91 98765 43210</p>
            <p className="flex gap-2"><Mail size={18} /> hello@monishhandloom.com</p>
          </div>
        </div>
      </div>
      <div className="border-t border-earth-700 py-4 text-center text-xs text-earth-100">© 2026 Monish Handloom. All rights reserved.</div>
    </footer>
  );
}
