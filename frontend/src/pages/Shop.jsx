import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/Shop.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const CATEGORIES = [
  { value: 'all', label: 'All Products' },
  { value: 'vibrators', label: 'Vibrators' },
  { value: 'massagers', label: 'Massagers' },
  { value: 'couples', label: 'Couples' },
  { value: 'anal', label: 'Anal' },
  { value: 'bdsm', label: 'BDSM' },
  { value: 'accessories', label: 'Accessories' },
];

const SORTS = [
  { value: '', label: 'Featured' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'reviews', label: 'Most Reviewed' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || '';
  const search = searchParams.get('search') || '';

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category && category !== 'all') params.set('category', category);
    if (sort) params.set('sort', sort);
    if (search) params.set('search', search);

    fetch(`${API}/products?${params}`)
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [category, sort, search]);

  const setParam = (key, value) => {
    const p = new URLSearchParams(searchParams);
    if (value) p.set(key, value); else p.delete(key);
    setSearchParams(p);
  };

  return (
    <div className="shop">
      {/* Hero */}
      <section className="shop__hero">
        <div className="shop__hero-inner">
          <h1>Discover Your Pleasure</h1>
          <p>Premium adult products, delivered discreetly in plain packaging.</p>
        </div>
      </section>

      {/* Filters */}
      <div className="shop__filters">
        <div className="shop__categories">
          {CATEGORIES.map(c => (
            <button
              key={c.value}
              className={`cat-btn ${category === c.value ? 'active' : ''}`}
              onClick={() => setParam('category', c.value === 'all' ? '' : c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="shop__sort">
          <select value={sort} onChange={e => setParam('sort', e.target.value)}>
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>

      {search && (
        <div className="shop__search-info">
          Results for <strong>"{search}"</strong>
          <button onClick={() => { const p = new URLSearchParams(searchParams); p.delete('search'); setSearchParams(p); }}>✕ Clear</button>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="shop__loading">Loading products…</div>
      ) : products.length === 0 ? (
        <div className="shop__empty">No products found.</div>
      ) : (
        <div className="shop__grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}

      {/* Trust badges */}
      <div className="shop__trust">
        <div className="trust-item">📦 Discreet Packaging</div>
        <div className="trust-item">🔒 Secure Checkout</div>
        <div className="trust-item">🚚 Free Shipping over $75</div>
        <div className="trust-item">↩️ Easy Returns</div>
      </div>
    </div>
  );
}
