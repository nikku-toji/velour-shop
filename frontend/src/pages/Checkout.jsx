import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Checkout.css';

export default function Checkout() {
  const { items, total, placeOrder } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'IN',
    cardName: '', cardNumber: '', cardExpiry: '', cardCvv: '',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleOrder = async () => {
    setLoading(true); setError('');
    try {
      const order = await placeOrder(
        { name: `${form.firstName} ${form.lastName}`, email: form.email, phone: form.phone },
        { address: form.address, city: form.city, state: form.state, zip: form.zip, country: form.country }
      );
      navigate(`/order-confirmation/${order.id}`);
    } catch (e) {
      setError('Something went wrong. Please try again.');
    } finally { setLoading(false); }
  };

  if (items.length === 0) { navigate('/cart'); return null; }

  const shipping = total >= 75 ? 0 : 7.99;
  const orderTotal = (total + shipping).toFixed(2);

  return (
    <div className="checkout">
      <h1 className="checkout__title">Checkout</h1>

      {/* Steps */}
      <div className="checkout__steps">
        {['Details', 'Shipping', 'Payment'].map((s, i) => (
          <div key={s} className={`checkout__step ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
            <span className="checkout__step-num">{step > i + 1 ? '✓' : i + 1}</span>
            <span>{s}</span>
          </div>
        ))}
      </div>

      <div className="checkout__layout">
        <div className="checkout__form">
          {step === 1 && (
            <div className="checkout__section">
              <h2>Contact Details</h2>
              <div className="checkout__row">
                <div className="checkout__field">
                  <label>First Name</label>
                  <input value={form.firstName} onChange={e => set('firstName', e.target.value)} placeholder="Jane" />
                </div>
                <div className="checkout__field">
                  <label>Last Name</label>
                  <input value={form.lastName} onChange={e => set('lastName', e.target.value)} placeholder="Doe" />
                </div>
              </div>
              <div className="checkout__field">
                <label>Email</label>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="jane@example.com" />
              </div>
              <div className="checkout__field">
                <label>Phone</label>
                <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98765 43210" />
              </div>
              <button className="checkout__next" onClick={() => setStep(2)}
                disabled={!form.firstName || !form.email}>
                Continue to Shipping →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="checkout__section">
              <h2>Shipping Address</h2>
              <div className="checkout__field">
                <label>Street Address</label>
                <input value={form.address} onChange={e => set('address', e.target.value)} placeholder="123 Main St" />
              </div>
              <div className="checkout__row">
                <div className="checkout__field">
                  <label>City</label>
                  <input value={form.city} onChange={e => set('city', e.target.value)} placeholder="Mumbai" />
                </div>
                <div className="checkout__field">
                  <label>State</label>
                  <input value={form.state} onChange={e => set('state', e.target.value)} placeholder="Maharashtra" />
                </div>
              </div>
              <div className="checkout__row">
                <div className="checkout__field">
                  <label>PIN Code</label>
                  <input value={form.zip} onChange={e => set('zip', e.target.value)} placeholder="400001" />
                </div>
                <div className="checkout__field">
                  <label>Country</label>
                  <select value={form.country} onChange={e => set('country', e.target.value)}>
                    <option value="IN">India</option>
                    <option value="US">United States</option>
                    <option value="GB">United Kingdom</option>
                    <option value="AU">Australia</option>
                  </select>
                </div>
              </div>
              <div className="checkout__nav">
                <button className="checkout__back" onClick={() => setStep(1)}>← Back</button>
                <button className="checkout__next" onClick={() => setStep(3)}
                  disabled={!form.address || !form.city}>
                  Continue to Payment →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="checkout__section">
              <h2>Payment</h2>
              <p className="checkout__card-note">🔒 This is a demo — no real charges will be made.</p>
              <div className="checkout__field">
                <label>Name on Card</label>
                <input value={form.cardName} onChange={e => set('cardName', e.target.value)} placeholder="Jane Doe" />
              </div>
              <div className="checkout__field">
                <label>Card Number</label>
                <input value={form.cardNumber} onChange={e => set('cardNumber', e.target.value)} placeholder="4242 4242 4242 4242" maxLength={19} />
              </div>
              <div className="checkout__row">
                <div className="checkout__field">
                  <label>Expiry</label>
                  <input value={form.cardExpiry} onChange={e => set('cardExpiry', e.target.value)} placeholder="MM/YY" maxLength={5} />
                </div>
                <div className="checkout__field">
                  <label>CVV</label>
                  <input value={form.cardCvv} onChange={e => set('cardCvv', e.target.value)} placeholder="123" maxLength={3} type="password" />
                </div>
              </div>
              {error && <p className="checkout__error">{error}</p>}
              <div className="checkout__nav">
                <button className="checkout__back" onClick={() => setStep(2)}>← Back</button>
                <button className="checkout__place" onClick={handleOrder} disabled={loading || !form.cardNumber}>
                  {loading ? 'Processing…' : `Place Order · $${orderTotal}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="checkout__sidebar">
          <h2>Your Order</h2>
          {items.map(item => (
            <div key={item.productId} className="checkout__sidebar-item">
              <img src={item.product.images[0]} alt={item.product.name} />
              <div>
                <div className="checkout__sidebar-name">{item.product.name}</div>
                <div className="checkout__sidebar-qty">Qty: {item.quantity}</div>
              </div>
              <div className="checkout__sidebar-price">${(item.product.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
          <div className="checkout__sidebar-row"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
          <div className="checkout__sidebar-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></div>
          <div className="checkout__sidebar-row checkout__sidebar-row--total"><span>Total</span><span>${orderTotal}</span></div>
        </div>
      </div>
    </div>
  );
}
