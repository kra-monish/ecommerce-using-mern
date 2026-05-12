import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/currency';

export default function Profile() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const localOrders = JSON.parse(localStorage.getItem('mh_orders') || '[]');
    api.get('/orders/my').then(({ data }) => setOrders(data.length ? data : localOrders)).catch(() => setOrders(localOrders));
  }, []);

  return (
    <section className="container-pad py-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">Account</p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">{user?.name}</h1>
          <p className="mt-2 text-earth-500">{user?.email}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="surface p-6">
          <h2 className="font-display text-2xl font-semibold">Profile</h2>
          <p className="mt-4 text-sm text-earth-600">Phone: {user?.phone || 'Not added'}</p>
          <p className="mt-2 text-sm text-earth-600">Role: {user?.role}</p>
        </div>

        <div className="surface p-6 lg:col-span-2">
          <h2 className="font-display text-2xl font-semibold">Order & Delivery Details</h2>
          <div className="mt-5 space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="rounded-lg border border-earth-100 p-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold">Order #{order._id.slice(-6)}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-earth-100 px-3 py-1 text-xs font-semibold capitalize text-earth-700">{order.orderStatus}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${order.paymentStatus === 'paid' ? 'bg-leaf/10 text-leaf' : 'bg-gold/15 text-earth-700'}`}>
                      Payment {order.paymentStatus || 'pending'}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-sm text-earth-500">{formatPrice(order.total)} · {order.items.length} item(s) · {order.paymentMethod || 'COD'}</p>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <Detail title="Delivery address">
                    {order.shippingAddress?.fullName}<br />
                    {order.shippingAddress?.line1}{order.shippingAddress?.line2 ? `, ${order.shippingAddress.line2}` : ''}<br />
                    {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}<br />
                    Phone: {order.shippingAddress?.phone}
                  </Detail>
                  <Detail title="Delivery partner">
                    {order.deliveryPartner?.name || 'Monish Express'}<br />
                    Tracking: {order.deliveryPartner?.trackingNumber || 'Will be updated'}<br />
                    Contact: {order.deliveryPartner?.phone || '+91 98765 43210'}<br />
                    ETA: {order.deliveryPartner?.eta || '3-5 business days'}
                  </Detail>
                </div>
              </div>
            ))}
            {orders.length === 0 && <p className="text-sm text-earth-500">No orders yet.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Detail({ title, children }) {
  return (
    <div className="rounded-lg bg-earth-50 p-3">
      <p className="text-xs font-semibold uppercase tracking-widest text-earth-400">{title}</p>
      <p className="mt-2 text-sm leading-6 text-earth-700">{children}</p>
    </div>
  );
}
