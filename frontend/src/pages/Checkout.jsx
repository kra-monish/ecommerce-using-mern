import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/currency';

const deliveryPartners = [
  { name: 'Monish Express', phone: '+91 98765 43210', eta: '3-5 business days' },
  { name: 'Blue Dart', phone: '+91 1860 233 1234', eta: '4-6 business days' },
  { name: 'DTDC', phone: '+91 73057 70577', eta: '5-7 business days' },
  { name: 'India Post Parcel', phone: '+91 1800 266 6868', eta: '6-9 business days' }
];

const paymentMethods = [
  { value: 'UPI', label: 'UPI', note: 'Marked paid after order placement' },
  { value: 'Card', label: 'Card', note: 'Marked paid after order placement' },
  { value: 'COD', label: 'Cash on delivery', note: 'Payment pending until delivery' }
];

export default function Checkout() {
  const { items, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', line1: '', line2: '', city: '', state: '', postalCode: '', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [partnerName, setPartnerName] = useState(deliveryPartners[0].name);
  const [error, setError] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal >= 5000 ? 0 : 149;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shippingFee + tax;
  const selectedPartner = deliveryPartners.find((partner) => partner.name === partnerName) || deliveryPartners[0];
  const paymentStatus = paymentMethod === 'COD' ? 'pending' : 'paid';

  const deliveryPartner = {
    name: selectedPartner.name,
    phone: selectedPartner.phone,
    eta: selectedPartner.eta,
    trackingNumber: `MH${Date.now().toString().slice(-8)}`
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await api.post('/orders', {
        items: items.map((item) => ({ product: item._id, quantity: item.quantity })),
        shippingAddress: form,
        paymentMethod,
        paymentStatus,
        deliveryPartner
      });
      clearCart();
      navigate('/profile');
    } catch (err) {
      const order = {
        _id: `local-${Date.now()}`,
        items,
        shippingAddress: form,
        paymentMethod,
        paymentStatus,
        deliveryPartner,
        orderStatus: 'placed',
        subtotal,
        shippingFee,
        tax,
        total,
        createdAt: new Date().toISOString()
      };
      const existing = JSON.parse(localStorage.getItem('mh_orders') || '[]');
      localStorage.setItem('mh_orders', JSON.stringify([order, ...existing]));
      clearCart();
      navigate('/profile');
    }
  };

  return (
    <section className="container-pad py-10">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">Secure checkout</p>
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Delivery & Payment</h1>
        <p className="mt-3 text-earth-600">Add the delivery details, choose your payment method, and assign a delivery partner for this order.</p>
      </div>

      <form onSubmit={submit} className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-6">
          <section className="surface grid gap-4 p-6">
            <h2 className="font-display text-2xl font-semibold">Delivery address</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <input className="input md:col-span-2" required placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              <input className="input md:col-span-2" required placeholder="House no, street, area" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} />
              <input className="input md:col-span-2" placeholder="Landmark or apartment (optional)" value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} />
              <input className="input" required placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              <input className="input" required placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
              <input className="input" required placeholder="PIN code" value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} />
              <input className="input" required placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          </section>

          <section className="surface grid gap-4 p-6">
            <h2 className="font-display text-2xl font-semibold">Payment method</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {paymentMethods.map((method) => (
                <label key={method.value} className={`cursor-pointer rounded-lg border p-4 transition ${paymentMethod === method.value ? 'border-earth-700 bg-earth-100' : 'border-earth-100 bg-white'}`}>
                  <input className="sr-only" type="radio" name="paymentMethod" value={method.value} checked={paymentMethod === method.value} onChange={(e) => setPaymentMethod(e.target.value)} />
                  <span className="block font-semibold">{method.label}</span>
                  <span className="mt-1 block text-xs leading-5 text-earth-500">{method.note}</span>
                </label>
              ))}
            </div>
            <p className={`rounded-lg p-3 text-sm font-semibold ${paymentStatus === 'paid' ? 'bg-leaf/10 text-leaf' : 'bg-gold/15 text-earth-700'}`}>
              Payment status: {paymentStatus === 'paid' ? 'Paid' : 'Pending'}
            </p>
          </section>

          <section className="surface grid gap-4 p-6">
            <h2 className="font-display text-2xl font-semibold">Delivery partner</h2>
            <select className="input" value={partnerName} onChange={(e) => setPartnerName(e.target.value)}>
              {deliveryPartners.map((partner) => <option key={partner.name}>{partner.name}</option>)}
            </select>
            <div className="grid gap-3 md:grid-cols-3">
              <Info label="Partner" value={selectedPartner.name} />
              <Info label="Contact" value={selectedPartner.phone} />
              <Info label="Estimate" value={selectedPartner.eta} />
            </div>
          </section>
        </div>

        <aside className="surface h-fit p-6">
          <h2 className="font-display text-2xl font-semibold">Order summary</h2>
          <div className="mt-5 space-y-4">
            {items.map((item) => (
              <div key={item._id} className="flex justify-between gap-3 text-sm">
                <span>{item.name} x {item.quantity}</span>
                <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3 border-t border-earth-100 pt-4 text-sm">
            <p className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
            <p className="flex justify-between"><span>Shipping</span><span>{formatPrice(shippingFee)}</span></p>
            <p className="flex justify-between"><span>GST estimate</span><span>{formatPrice(tax)}</span></p>
            <p className="flex justify-between text-lg font-semibold"><span>Total</span><span>{formatPrice(total)}</span></p>
          </div>
          {error && <p className="mt-4 text-sm text-vermilion">{error}</p>}
          <button className="btn-primary mt-6 w-full" disabled={!items.length}>Place order</button>
        </aside>
      </form>
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-lg border border-earth-100 bg-earth-50 p-4">
      <p className="text-xs uppercase tracking-widest text-earth-400">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}
