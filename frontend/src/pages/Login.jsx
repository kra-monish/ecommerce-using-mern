import { LockKeyhole, Mail } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const user = await login(form);
      navigate(user.role === 'admin' ? '/admin' : '/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <section className="container-pad grid min-h-[calc(100vh-5rem)] items-center gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(360px,480px)]">
      <div className="hidden min-w-0 overflow-hidden rounded-lg lg:block">
        <img
          src="https://cdn.pixabay.com/photo/2015/04/22/15/08/saree-734917_1280.jpg"
          alt="Monish Handloom silk saree"
          className="h-[520px] max-h-[70vh] w-full object-cover xl:h-[620px]"
        />
      </div>
      <form onSubmit={submit} className="surface mx-auto w-full max-w-md p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">Account</p>
        <h1 className="mt-2 font-display text-4xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-sm text-earth-500">Login to save wishlist items, checkout faster, and view order history.</p>
        <div className="mt-6 grid gap-4">
          <label className="relative">
            <Mail className="pointer-events-none absolute left-4 top-3.5 text-earth-400" size={18} />
            <input className="input input-icon" required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label className="relative">
            <LockKeyhole className="pointer-events-none absolute left-4 top-3.5 text-earth-400" size={18} />
            <input className="input input-icon" required minLength={6} type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>
          {error && <p className="text-sm text-vermilion">{error}</p>}
          <button className="btn-primary" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setForm({ email: 'admin@monishhandloom.com', password: 'Admin@12345' })}
          >
            Fill admin demo
          </button>
        </div>
        <p className="mt-5 text-sm text-earth-600">New here? <Link to="/signup" className="font-semibold text-vermilion">Create an account</Link></p>
        <p className="mt-3 text-xs leading-5 text-earth-400">If the backend is not running, this page uses a local demo login so the website still works for preview.</p>
      </form>
    </section>
  );
}
