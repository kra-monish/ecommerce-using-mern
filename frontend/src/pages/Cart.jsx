import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mediaUrl } from '../api/client';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/currency';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 149;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + tax;

  return (
    <section className="container-pad py-10">
      <h1 className="font-display text-5xl font-semibold">Shopping Cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item._id} className="surface flex gap-4 p-4">
              <img src={mediaUrl(item.images?.[0])} alt={item.name} className="h-28 w-24 rounded-lg object-cover" />
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-semibold">{item.name}</h2>
                    <p className="text-sm text-earth-500">{formatPrice(item.price)}</p>
                  </div>
                  <button onClick={() => removeItem(item._id)} className="text-vermilion" aria-label="Remove"><Trash2 size={18} /></button>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="rounded-full border p-2"><Minus size={14} /></button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="rounded-full border p-2"><Plus size={14} /></button>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="surface p-8 text-center">Your cart is empty.</p>}
        </div>
        <aside className="surface h-fit p-6">
          <h2 className="font-display text-2xl font-semibold">Order Summary</h2>
          <div className="mt-6 space-y-3 text-sm">
            <p className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
            <p className="flex justify-between"><span>Shipping</span><span>{formatPrice(shipping)}</span></p>
            <p className="flex justify-between"><span>GST estimate</span><span>{formatPrice(tax)}</span></p>
            <p className="flex justify-between border-t pt-3 text-lg font-semibold"><span>Total</span><span>{formatPrice(total)}</span></p>
          </div>
          <Link to="/checkout" className="btn-primary mt-6 w-full">Checkout</Link>
        </aside>
      </div>
    </section>
  );
}
