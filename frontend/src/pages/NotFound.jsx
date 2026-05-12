import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container-pad flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="font-display text-6xl font-semibold">Page not found</h1>
      <p className="mt-4 text-earth-600">The page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary mt-6">Return home</Link>
    </section>
  );
}
