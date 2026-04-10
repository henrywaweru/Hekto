import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Heart, Phone, Mail, X, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { products } from '../data/products';

export default function Navbar({ onCartOpen }) {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (q) => {
    setSearchQuery(q);
    if (q.trim().length > 1) {
      const results = products.filter(p =>
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.category.toLowerCase().includes(q.toLowerCase())
      );
      setSearchResults(results.slice(0, 5));
    } else {
      setSearchResults([]);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
      setSearchResults([]);
    }
  };

  return (
    <>
      {/* Top bar */}
      <div style={{ background: '#7E33E0', padding: '8px 0', fontSize: '0.8rem', color: 'rgba(255,255,255,0.9)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={13} /> hello@hekto.com</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={13} /> +1 (234) 567-890</span>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {user ? (
              <span style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span>Hi, {user.name}</span>
                <button onClick={logout} style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', background: 'none', border: 'none', cursor: 'pointer' }}>Logout</button>
              </span>
            ) : (
              <Link to="/login" style={{ color: 'rgba(255,255,255,0.9)' }}>Login</Link>
            )}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 1000 }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px', gap: '24px' }}>
          {/* Logo */}
          <Link to="/" style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--blue)', letterSpacing: '-1px', flexShrink: 0 }}>
            Hekto
          </Link>

          {/* Nav links - desktop */}
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="nav-links">
            {[['Home', '/'], ['Products', '/products'], ['Blog', '/blog'], ['Contact', '/contact']].map(([label, path]) => (
              <Link key={path} to={path} style={{ fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '0.95rem', color: 'var(--blue)', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--pink)'}
                onMouseLeave={e => e.target.style.color = 'var(--blue)'}>
                {label}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
            {/* Search */}
            <div style={{ position: 'relative' }}>
              <button onClick={() => { setSearchOpen(!searchOpen); setSearchQuery(''); setSearchResults([]); }}
                style={{ color: 'var(--blue)', display: 'flex', alignItems: 'center' }}>
                {searchOpen ? <X size={20} /> : <Search size={20} />}
              </button>
              {searchOpen && (
                <div style={{ position: 'absolute', right: 0, top: '40px', background: 'white', borderRadius: '8px', boxShadow: 'var(--shadow-lg)', width: '320px', zIndex: 2000, overflow: 'hidden' }}>
                  <form onSubmit={handleSearchSubmit} style={{ display: 'flex', borderBottom: '1px solid #eee' }}>
                    <input value={searchQuery} onChange={e => handleSearch(e.target.value)}
                      placeholder="Search furniture..."
                      autoFocus
                      style={{ flex: 1, padding: '12px 16px', border: 'none', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text)' }} />
                    <button type="submit" style={{ padding: '12px 16px', background: 'var(--pink)', color: 'white' }}>
                      <Search size={16} />
                    </button>
                  </form>
                  {searchResults.length > 0 && (
                    <div>
                      {searchResults.map(p => (
                        <Link key={p.id} to={`/products?search=${encodeURIComponent(p.name)}`}
                          onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}
                          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px', borderBottom: '1px solid #f5f5f5', transition: 'background 0.15s' }}
                          onMouseEnter={e => e.currentTarget.style.background = 'var(--light)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                          <img src={p.image} alt={p.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                          <div>
                            <div style={{ fontFamily: 'var(--font-head)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--blue)' }}>{p.name}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--pink)', fontWeight: 700 }}>${p.price}</div>
                          </div>
                        </Link>
                      ))}
                      <Link to={`/products?search=${encodeURIComponent(searchQuery)}`}
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}
                        style={{ display: 'block', padding: '10px 16px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--purple)', fontFamily: 'var(--font-head)', fontWeight: 600 }}>
                        View all results →
                      </Link>
                    </div>
                  )}
                  {searchQuery.length > 1 && searchResults.length === 0 && (
                    <div style={{ padding: '16px', textAlign: 'center', color: 'var(--gray)', fontSize: '0.9rem' }}>No products found</div>
                  )}
                </div>
              )}
            </div>

            <Link to="/login" style={{ color: 'var(--blue)', display: 'flex', alignItems: 'center' }}>
              <User size={20} />
            </Link>

            <button onClick={onCartOpen} style={{ color: 'var(--blue)', display: 'flex', alignItems: 'center', position: 'relative' }}>
              <ShoppingCart size={20} />
              {count > 0 && (
                <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--pink)', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                  {count}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button onClick={() => setMenuOpen(!menuOpen)} style={{ color: 'var(--blue)', display: 'none' }} className="mobile-menu-btn">
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: 'white', borderTop: '1px solid #eee', padding: '16px 24px' }}>
            {[['Home', '/'], ['Products', '/products'], ['Blog', '/blog'], ['Contact', '/contact'], ['Login', '/login']].map(([label, path]) => (
              <Link key={path} to={path} onClick={() => setMenuOpen(false)}
                style={{ display: 'block', padding: '10px 0', fontFamily: 'var(--font-head)', fontWeight: 600, color: 'var(--blue)', borderBottom: '1px solid #f5f5f5' }}>
                {label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
