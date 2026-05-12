import { Edit3, Package, Plus, Trash2, Users } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { api } from '../../api/client';
import { formatPrice } from '../../utils/currency';

const emptyProduct = {
  name: '',
  description: '',
  price: '',
  compareAtPrice: '',
  images: '',
  category: '',
  fabric: '',
  weave: '',
  work: '',
  color: '',
  care: '',
  stock: '',
  tags: '',
  isFeatured: false
};

export default function AdminDashboard() {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const rugCategoryId = categories.find((category) => /kaleen|rug|dhurrie/i.test(category.name))?._id || '';
  const visibleProducts = tab === 'rugs'
    ? products.filter((product) => /rug|dhurrie|kaleen|carpet/i.test(`${product.name} ${product.tags?.join(' ') || ''} ${product.category?.name || ''}`))
    : products;

  const stats = useMemo(() => ({
    products: products.length,
    orders: orders.length,
    users: users.length,
    revenue: orders.reduce((sum, order) => sum + order.total, 0)
  }), [products, orders, users]);

  const load = async () => {
    const [productRes, categoryRes, orderRes, userRes] = await Promise.all([
      api.get('/products?limit=50'),
      api.get('/categories'),
      api.get('/orders'),
      api.get('/users')
    ]);
    setProducts(productRes.data.products);
    setCategories(categoryRes.data);
    setOrders(orderRes.data);
    setUsers(userRes.data);
  };

  useEffect(() => {
    load().catch(() => setMessage('Could not load admin data'));
  }, []);

  const saveProduct = async (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
      stock: Number(form.stock),
      images: form.images.split(',').map((url) => url.trim()).filter(Boolean),
      tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean)
    };
    if (editingId) await api.put(`/products/${editingId}`, payload);
    else await api.post('/products', payload);
    setForm(emptyProduct);
    setEditingId(null);
    setMessage('Product saved');
    load();
  };

  const setupRugProduct = (type) => {
    const isDhurrie = type === 'dhurrie';
    setForm((current) => ({
      ...current,
      category: rugCategoryId || current.category,
      name: current.name || (isDhurrie ? 'Handwoven Cotton Dhurrie' : 'Handwoven Area Rug'),
      description: current.description || (isDhurrie
        ? 'A handwoven dhurrie made for bedrooms, lounges, and everyday Indian homes.'
        : 'A handwoven rug with artisanal texture for living rooms, dining spaces, and calm interiors.'),
      fabric: current.fabric || (isDhurrie ? 'Cotton' : 'Wool and cotton'),
      weave: current.weave || (isDhurrie ? 'Flatweave dhurrie' : 'Handwoven rug weave'),
      work: current.work || 'Artisan handwoven pattern',
      care: current.care || 'Vacuum gently and spot clean',
      tags: current.tags || (isDhurrie ? 'dhurrie, rug, cotton, handloom' : 'rug, kaleen, carpet, handloom'),
      stock: current.stock || '10'
    }));
    setTab('rugs');
  };

  const edit = (product) => {
    setEditingId(product._id);
    setForm({
      ...emptyProduct,
      ...product,
      category: product.category?._id || product.category,
      images: product.images?.join(', ') || '',
      tags: product.tags?.join(', ') || ''
    });
    setTab(/rug|dhurrie|kaleen|carpet/i.test(`${product.name} ${product.tags?.join(' ') || ''} ${product.category?.name || ''}`) ? 'rugs' : 'products');
  };

  const archive = async (id) => {
    await api.delete(`/products/${id}`);
    setMessage('Product archived');
    load();
  };

  const updateOrder = async (id, orderStatus) => {
    await api.put(`/orders/${id}/status`, { orderStatus });
    load();
  };

  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const data = new FormData();
    data.append('image', file);
    setUploading(true);
    try {
      const response = await api.post('/uploads/product', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setForm((current) => ({
        ...current,
        images: current.images ? `${current.images}, ${response.data.url}` : response.data.url
      }));
      setMessage('Image uploaded');
    } finally {
      setUploading(false);
    }
  };

  const updateRole = async (id, role) => {
    await api.put(`/users/${id}/role`, { role });
    load();
  };

  const deactivateUser = async (id) => {
    await api.delete(`/users/${id}`);
    load();
  };

  return (
    <section className="container-pad py-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">Admin</p>
          <h1 className="mt-2 font-display text-5xl font-semibold">Dashboard</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ['products', 'Products'],
            ['rugs', 'Rugs & dhurries'],
            ['orders', 'Orders'],
            ['users', 'Users']
          ].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === key ? 'bg-earth-700 text-white' : 'bg-white text-earth-700'}`}>{label}</button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <Stat icon={Package} label="Products" value={stats.products} />
        <Stat icon={Plus} label="Orders" value={stats.orders} />
        <Stat icon={Users} label="Users" value={stats.users} />
        <Stat icon={Package} label="Revenue" value={formatPrice(stats.revenue)} />
      </div>
      {message && <p className="mt-4 rounded-lg bg-leaf/10 p-3 text-sm text-leaf">{message}</p>}

      {(tab === 'products' || tab === 'rugs') && (
        <div className="mt-8 grid gap-8 lg:grid-cols-[420px_1fr]">
          <form onSubmit={saveProduct} className="surface grid h-fit gap-3 p-5">
            <h2 className="font-display text-2xl font-semibold">{editingId ? 'Edit product' : tab === 'rugs' ? 'Add rug or dhurrie' : 'Add product'}</h2>
            {tab === 'rugs' && (
              <div className="rounded-lg border border-earth-100 bg-earth-50 p-4">
                <p className="text-sm font-semibold text-earth-800">Quick setup</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setupRugProduct('rug')} className="btn-secondary px-3 py-2">Rug</button>
                  <button type="button" onClick={() => setupRugProduct('dhurrie')} className="btn-secondary px-3 py-2">Dhurrie</button>
                </div>
              </div>
            )}
            {['name', 'description', 'price', 'compareAtPrice', 'images', 'fabric', 'weave', 'work', 'color', 'care', 'stock', 'tags'].map((key) => (
              <input key={key} className="input" required={['name', 'description', 'price', 'images', 'stock'].includes(key)} placeholder={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            ))}
            <label className="rounded-xl border border-dashed border-earth-300 bg-earth-50 p-4 text-sm text-earth-600">
              <span className="font-semibold text-earth-800">{uploading ? 'Uploading image...' : 'Upload product image'}</span>
              <input type="file" accept="image/*" className="mt-3 block w-full text-sm" onChange={uploadImage} disabled={uploading} />
            </label>
            <select className="input" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="">Select category</option>
              {categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}
            </select>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
            <button className="btn-primary">{editingId ? 'Update product' : 'Create product'}</button>
          </form>
          <div className="surface overflow-hidden">
            {visibleProducts.map((product) => (
              <div key={product._id} className="flex items-center justify-between gap-4 border-b border-earth-100 p-4">
                <div>
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-sm text-earth-500">{formatPrice(product.price)} · Stock {product.stock}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => edit(product)} className="rounded-full p-2 hover:bg-earth-100" aria-label="Edit"><Edit3 size={18} /></button>
                  <button onClick={() => archive(product._id)} className="rounded-full p-2 text-vermilion hover:bg-earth-100" aria-label="Delete"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
            {!visibleProducts.length && <p className="p-5 text-sm text-earth-500">No products found in this section.</p>}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="surface mt-8 overflow-hidden">
          {orders.map((order) => (
            <div key={order._id} className="grid gap-3 border-b border-earth-100 p-4 md:grid-cols-[1fr_160px_160px] md:items-center">
              <div>
                <p className="font-semibold">#{order._id.slice(-6)} · {order.user?.name}</p>
                <p className="text-sm text-earth-500">{formatPrice(order.total)} · {order.items.length} item(s)</p>
              </div>
              <p className="text-sm capitalize text-leaf">{order.orderStatus}</p>
              <select className="input" value={order.orderStatus} onChange={(e) => updateOrder(order._id, e.target.value)}>
                {['placed', 'packed', 'shipped', 'delivered', 'cancelled'].map((status) => <option key={status}>{status}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}

      {tab === 'users' && (
        <div className="surface mt-8 overflow-hidden">
          {users.map((user) => (
            <div key={user._id} className="flex flex-wrap items-center justify-between gap-3 border-b border-earth-100 p-4">
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-earth-500">{user.email} · {user.isActive ? 'Active' : 'Inactive'}</p>
              </div>
              <div className="flex items-center gap-2">
                <select className="input min-w-32" value={user.role} onChange={(e) => updateRole(user._id, e.target.value)}>
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
                <button onClick={() => deactivateUser(user._id)} className="rounded-full p-2 text-vermilion hover:bg-earth-100" aria-label="Deactivate"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="surface flex items-center gap-4 p-5">
      <span className="rounded-full bg-gold/15 p-3 text-earth-700"><Icon /></span>
      <div>
        <p className="text-sm text-earth-500">{label}</p>
        <p className="text-xl font-semibold">{value}</p>
      </div>
    </div>
  );
}
