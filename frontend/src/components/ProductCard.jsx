import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__img-wrap">
        <img src={product.images[0]} alt={product.name} className="product-card__img" />
        <div className="product-card__badges">
          {product.tags.includes('bestseller') && <span className="badge badge--gold">Bestseller</span>}
          {product.tags.includes('new') && <span className="badge badge--teal">New</span>}
          {discount && <span className="badge badge--red">-{discount}%</span>}
        </div>
      </Link>

      <div className="product-card__body">
        <Link to={`/product/${product.id}`}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>
        <div className="product-card__rating">
          <span className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
          <span className="review-count">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="product-card__price">
          <span className="price-current">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="price-original">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button
          className="product-card__btn"
          onClick={() => addToCart(product.id)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
