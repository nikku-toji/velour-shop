import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

export default function Navbar() {
  const { count } = useCart();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) { navigate(`/?search=${encodeURIComponent(search.trim())}`); setSearch(''); }
  };

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">✦ Velour</Link>

        <form className="navbar__search" onSubmit={handleSearch}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="navbar__search-input"
          />
          <button type="submit" className="navbar__search-btn">🔍</button>
        </form>

        <div className={`navbar__links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/?category=vibrators" onClick={() => setMenuOpen(false)}>Vibrators</Link>
          <Link to="/?category=couples" onClick={() => setMenuOpen(false)}>Couples</Link>
          <Link to="/?category=accessories" onClick={() => setMenuOpen(false)}>Accessories</Link>
        </div>

        <div className="navbar__actions">
          <Link to="/cart" className="navbar__cart">
            🛒
            {count > 0 && <span className="navbar__badge">{count}</span>}
          </Link>
          <button className="navbar__burger" onClick={() => setMenuOpen(m => !m)}>☰</button>
        </div>
      </div>
    </nav>
  );
}
