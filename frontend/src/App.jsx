import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import AgeGate from './components/AgeGate';
import Navbar from './components/Navbar';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import './styles/global.css';

export default function App() {
  const [ageVerified, setAgeVerified] = useState(
    () => localStorage.getItem('age_verified') === 'true'
  );

  const handleAgeConfirm = () => {
    localStorage.setItem('age_verified', 'true');
    setAgeVerified(true);
  };

  if (!ageVerified) return <AgeGate onConfirm={handleAgeConfirm} />;

  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="footer__inner">
            <span>✦ Velour — Adults Only (18+)</span>
            <div className="footer__links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Returns</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </footer>
      </BrowserRouter>
    </CartProvider>
  );
}
