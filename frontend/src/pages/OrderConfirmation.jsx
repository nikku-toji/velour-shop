import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/OrderConfirmation.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetch(`${API}/orders/${id}`)
      .then(r => r.json())
      .then(setOrder);
  }, [id]);

  if (!order) return <div className="oc__loading">Loading order…</div>;

  return (
    <div className="oc">
      <div className="oc__box">
        <div className="oc__icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p className="oc__sub">Thank you, {order.customer.name.split(' ')[0]}! Your order has been placed.</p>
        <div className="oc__id">Order ID: <strong>{order.id}</strong></div>
        <p className="oc__email">A confirmation will be sent to <strong>{order.customer.email}</strong></p>

        <div className="oc__items">
          {order.items.map(item => (
            <div key={item.productId} className="oc__item">
              <img src={item.product.images[0]} alt={item.product.name} />
              <span>{item.product.name} × {item.quantity}</span>
              <span>${(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="oc__total">Total: <strong>${order.total}</strong></div>
        <div className="oc__shipping">
          <strong>Shipping to:</strong> {order.shipping.address}, {order.shipping.city}, {order.shipping.state} {order.shipping.zip}
        </div>

        <div className="oc__trust">📦 Your order will be shipped in plain, discreet packaging.</div>
        <Link to="/" className="oc__btn">Continue Shopping</Link>
      </div>
    </div>
  );
}
