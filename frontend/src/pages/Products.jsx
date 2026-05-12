import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import ProductCard from '../components/ProductCard';
import { sampleCategories, sampleProducts } from '../data/catalog';

const filterLocalProducts = (filters) => {
  const search = filters.search.trim().toLowerCase();
  const filtered = sampleProducts.filter((product) => {
    const matchesSearch = !search || [product.name, product.description, product.category?.name, product.weave, product.work, ...(product.tags || [])]
      .join(' ')
      .toLowerCase()
      .includes(search);
    const matchesCategory = !filters.category || product.category?._id === filters.category;
    return matchesSearch && matchesCategory;
  });

  if (filters.sort === 'priceAsc') return [...filtered].sort((a, b) => a.price - b.price);
  if (filters.sort === 'priceDesc') return [...filtered].sort((a, b) => b.price - a.price);
  return filtered;
};

export default function Products() {
  const [params] = useSearchParams();
  const [products, setProducts] = useState(() => filterLocalProducts({ search: '', category: params.get('category') || '', sort: 'new' }));
  const [categories, setCategories] = useState(sampleCategories);
  const [filters, setFilters] = useState({ search: '', category: params.get('category') || '', sort: 'new' });

  const query = useMemo(() => new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString(), [filters]);

  useEffect(() => {
    api.get(`/products?${query}`)
      .then(({ data }) => setProducts(data.products?.length ? data.products : filterLocalProducts(filters)))
      .catch(() => setProducts(filterLocalProducts(filters)));
  }, [query, filters]);

  useEffect(() => {
    api.get('/categories').then(({ data }) => setCategories(data.length ? data : sampleCategories)).catch(() => setCategories(sampleCategories));
  }, []);

  return (
    <section className="container-pad py-10">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(560px,720px)] xl:items-end">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">Shop</p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">Handloom Collection</h1>
          <p className="mt-3 max-w-2xl text-earth-600">Shop sarees, dupattas, kaleen, rugs, and home linens with real handwoven details, artisan work, and Indian rupee pricing.</p>
        </div>
        <div className="grid w-full gap-3 rounded-lg border border-earth-100 bg-white p-3 shadow-sm sm:grid-cols-2 lg:grid-cols-[minmax(220px,1fr)_180px_160px]">
          <label className="relative sm:col-span-2 lg:col-span-1">
            <Search className="pointer-events-none absolute left-4 top-3.5 text-earth-400" size={18} />
            <input className="input input-icon" placeholder="Search sarees, kaleen, rugs..." value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
          </label>
          <select className="input" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
            <option value="">All categories</option>
            {categories.map((category) => <option value={category._id} key={category._id}>{category.name}</option>)}
          </select>
          <select className="input" value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
            <option value="new">Newest</option>
            <option value="priceAsc">Price low</option>
            <option value="priceDesc">Price high</option>
          </select>
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => <ProductCard key={product._id} product={product} />)}
      </div>
      {products.length === 0 && <p className="surface mt-10 p-8 text-center">No products found. Try a different search or category.</p>}
    </section>
  );
}
