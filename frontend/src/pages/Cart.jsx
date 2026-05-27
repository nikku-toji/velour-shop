import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

export default function Cart() {
  const { items, total, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) return (
    <div className="cart cart--empty">
      <div className="cart__empty-box">
        <div className="cart__empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/" className="cart__shop-btn">Start Shopping</Link>
      </div>
    </div>
  );

  return (
    <div className="cart">
      <h1 className="cart__title">Your Cart</h1>
      <div className="cart__layout">
        <div className="cart__items">
          {items.map(item => (
            <div key={item.productId} className="cart__item">
              <img src={item.product.images[0]} alt={item.product.name} className="cart__item-img" />
              <div className="cart__item-info">
                <Link to={`/product/${item.productId}`} className="cart__item-name">{item.product.name}</Link>
                <div className="cart__item-price">${item.product.price.toFixed(2)}</div>
                <div className="cart__item-qty">
                  <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                  <button className="cart__remove" onClick={() => updateQuantity(item.productId, 0)}>Remove</button>
                </div>
              </div>
              <div className="cart__item-subtotal">${(item.product.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
          <button className="cart__clear" onClick={clearCart}>Clear Cart</button>
        </div>

        <div className="cart__summary">
          <h2>Order Summary</h2>
          <div className="cart__summary-row">
            <span>Subtotal</span><span>${total.toFixed(2)}</span>
          </div>
          <div className="cart__summary-row">
            <span>Shipping</span><span>{total >= 75 ? 'FREE' : '$7.99'}</span>
          </div>
          {total < 75 && (
            <p className="cart__free-shipping">Add ${(75 - total).toFixed(2)} more for free shipping!</p>
          )}
          <div className="cart__summary-row cart__summary-row--total">
            <span>Total</span>
            <span>${(total < 75 ? total + 7.99 : total).toFixed(2)}</span>
          </div>
          <button className="cart__checkout-btn" onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>
          <p className="cart__secure">🔒 Secure & discreet checkout</p>
        </div>
      </div>
    </div>
  );
}
