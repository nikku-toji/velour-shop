import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/ProductDetail.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`${API}/products/${id}`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setProduct)
      .catch(() => navigate('/'));
  }, [id]);

  if (!product) return <div className="pd__loading">Loading…</div>;

  const handleAdd = async () => {
    await addToCart(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  return (
    <div className="pd">
      <button className="pd__back" onClick={() => navigate(-1)}>← Back</button>
      <div className="pd__layout">
        <div className="pd__img-wrap">
          <img src={product.images[0]} alt={product.name} className="pd__img" />
          {discount && <span className="pd__discount">-{discount}%</span>}
        </div>

        <div className="pd__info">
          <div className="pd__badges">
            {product.tags.map(t => <span key={t} className={`badge badge--${t === 'bestseller' ? 'gold' : t === 'new' ? 'teal' : 'red'}`}>{t}</span>)}
          </div>
          <h1 className="pd__name">{product.name}</h1>

          <div className="pd__rating">
            <span className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
            <span>{product.rating} · {product.reviews.toLocaleString()} reviews</span>
          </div>

          <div className="pd__price">
            <span className="pd__price-current">${product.price.toFixed(2)}</span>
            {product.originalPrice && <span className="pd__price-original">${product.originalPrice.toFixed(2)}</span>}
          </div>

          <p className="pd__desc">{product.description}</p>

          <ul className="pd__features">
            {product.features.map(f => <li key={f}>✓ {f}</li>)}
          </ul>

          <div className="pd__actions">
            <div className="pd__qty">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)}>+</button>
            </div>
            <button className={`pd__add-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
              {added ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>
          </div>

          <div className="pd__trust">
            <span>📦 Discreet packaging</span>
            <span>🔒 Secure checkout</span>
            <span>↩️ 30-day returns</span>
          </div>
        </div>
      </div>
    </div>
  );
}
