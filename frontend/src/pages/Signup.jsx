import { LockKeyhole, Mail, Phone, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { signup, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await signup(form);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <section className="container-pad grid min-h-[calc(100vh-5rem)] items-center gap-8 py-10 lg:grid-cols-[minmax(360px,480px)_minmax(0,1fr)]">
      <form onSubmit={submit} className="surface mx-auto w-full max-w-md p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">Join Monish</p>
        <h1 className="mt-2 font-display text-4xl font-semibold">Create account</h1>
        <p className="mt-2 text-sm text-earth-500">Save wishlist items and place orders for your favorite handloom pieces.</p>
        <div className="mt-6 grid gap-4">
          <label className="relative">
            <User className="pointer-events-none absolute left-4 top-3.5 text-earth-400" size={18} />
            <input className="input input-icon" required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label className="relative">
            <Mail className="pointer-events-none absolute left-4 top-3.5 text-earth-400" size={18} />
            <input className="input input-icon" required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label className="relative">
            <Phone className="pointer-events-none absolute left-4 top-3.5 text-earth-400" size={18} />
            <input className="input input-icon" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </label>
          <label className="relative">
            <LockKeyhole className="pointer-events-none absolute left-4 top-3.5 text-earth-400" size={18} />
            <input className="input input-icon" required minLength={6} type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>
          {error && <p className="text-sm text-vermilion">{error}</p>}
          <button className="btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Signup'}</button>
        </div>
        <p className="mt-5 text-sm text-earth-600">Already registered? <Link to="/login" className="font-semibold text-vermilion">Login</Link></p>
        <p className="mt-3 text-xs leading-5 text-earth-400">If the backend is offline, signup creates a local preview account automatically.</p>
      </form>
      <div className="hidden min-w-0 overflow-hidden rounded-lg lg:block">
        <img
          src="https://cdn.pixabay.com/photo/2022/12/04/07/03/woman-7633843_640.jpg"
          alt="Handloom weaving"
          className="h-[520px] max-h-[70vh] w-full object-cover xl:h-[620px]"
        />
      </div>
    </section>
  );
}
