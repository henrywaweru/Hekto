import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subbed, setSubbed] = useState(false);

  const handleSub = (e) => {
    e.preventDefault();
    if (email) { setSubbed(true); setEmail(''); setTimeout(() => setSubbed(false), 3000); }
  };

  return (
    <footer style={{ background: 'var(--blue)', color: 'rgba(255,255,255,0.85)', marginTop: 'auto' }}>
      <div className="container" style={{ paddingTop: '60px', paddingBottom: '40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '48px' }}>
          {/* Brand */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', fontWeight: 700, color: 'white', marginBottom: '16px' }}>Hekto</h2>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.7', color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>Crafting beautiful spaces with furniture that tells your story. Quality pieces for modern living.</p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'var(--transition)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--pink)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
                  <Icon size={16} color="white" />
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'white', marginBottom: '16px' }}>Categories</h4>
            {['Chairs', 'Sofas', 'Tables', 'Bedroom', 'Lighting', 'Decor'].map(cat => (
              <Link key={cat} to="/products" style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginBottom: '8px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--pink)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}>
                {cat}
              </Link>
            ))}
          </div>

          {/* Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'white', marginBottom: '16px' }}>Quick Links</h4>
            {[['Home', '/'], ['Products', '/products'], ['Blog', '/blog'], ['Contact', '/contact'], ['My Account', '/login']].map(([label, path]) => (
              <Link key={path} to={path} style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginBottom: '8px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--pink)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}>
                {label}
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'white', marginBottom: '16px' }}>Newsletter</h4>
            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '16px' }}>Get exclusive deals and design inspiration straight to your inbox.</p>
            <form onSubmit={handleSub} style={{ display: 'flex', gap: '0' }}>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Your email..."
                style={{ flex: 1, padding: '10px 14px', border: 'none', borderRadius: '4px 0 0 4px', outline: 'none', fontSize: '0.85rem', fontFamily: 'var(--font-body)' }} />
              <button type="submit" style={{ background: 'var(--pink)', color: 'white', padding: '10px 14px', borderRadius: '0 4px 4px 0', display: 'flex', alignItems: 'center' }}>
                <Send size={16} />
              </button>
            </form>
            {subbed && <p style={{ color: '#27ae60', fontSize: '0.85rem', marginTop: '8px' }}>✓ Subscribed!</p>}
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>© 2024 Hekto. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map(link => (
              <a key={link} href="#" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--pink)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
