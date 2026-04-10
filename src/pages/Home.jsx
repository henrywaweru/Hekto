import { Link } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Truck, Shield, HeadphonesIcon, RefreshCw, Star, ArrowRight } from 'lucide-react';

const heroSlides = [
  { title: "New Furniture Collection", sub: "Trends in 2024", desc: "Discover timeless pieces crafted for modern living. Elevate every room with designs that inspire.", img: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&h=500&fit=crop", badge: "30% OFF" },
  { title: "Premium Comfort Living", sub: "Designed for You", desc: "Our curated collections blend artistry with comfort. Find your perfect piece today.", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=500&fit=crop", badge: "New Arrivals" },
  { title: "Scandinavian Style", sub: "Minimal & Beautiful", desc: "Clean lines, natural materials, and timeless elegance. Shop our Scandinavian collection.", img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500&h=500&fit=crop", badge: "Featured" },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('New Arrival');
  const featuredProducts = products.filter(p => p.featured);
  const latestProducts = products.slice(0, 6);
  const trendingProducts = products.filter(p => p.trending).slice(0, 4);

  return (
    <main>
      {/* Hero */}
      <section style={{ background: 'var(--light)', minHeight: '520px', display: 'flex', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center', padding: '60px 24px' }}>
          <div style={{ animation: 'fadeInLeft 0.6s ease' }}>
            <p style={{ fontFamily: 'var(--font-head)', color: 'var(--pink)', fontWeight: 600, marginBottom: '12px', letterSpacing: '1px' }}>Best Furniture For Your Castle...</p>
            <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--blue)', lineHeight: 1.2, marginBottom: '16px' }}>
              {heroSlides[slide].title}<br />
              <span style={{ color: 'var(--purple)' }}>{heroSlides[slide].sub}</span>
            </h1>
            <p style={{ color: 'var(--gray)', lineHeight: '1.7', marginBottom: '28px', maxWidth: '420px', fontSize: '0.95rem' }}>
              {heroSlides[slide].desc}
            </p>
            <Link to="/products" className="btn-primary" style={{ fontSize: '1rem', padding: '14px 40px' }}>Shop Now</Link>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', width: '420px', height: '420px', borderRadius: '50%', background: 'rgba(251,46,134,0.12)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
            <img src={heroSlides[slide].img} alt="Hero" style={{ width: '380px', height: '380px', objectFit: 'cover', borderRadius: '50%', position: 'relative', zIndex: 1, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }} />
            <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'var(--pink)', color: 'white', borderRadius: '50%', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.85rem', textAlign: 'center', zIndex: 2 }}>
              {heroSlides[slide].badge}
            </div>
          </div>
        </div>
        {/* Slide dots */}
        <div style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px' }}>
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? '24px' : '10px', height: '10px', borderRadius: '5px', background: i === slide ? 'var(--pink)' : 'var(--gray)', transition: 'all 0.3s', border: 'none', cursor: 'pointer' }} />
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="products-grid">
            {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Latest */}
      <section className="section" style={{ background: 'var(--light)' }}>
        <div className="container">
          <h2 className="section-title">Latest Products</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginBottom: '40px', flexWrap: 'wrap' }}>
            {['New Arrival', 'Best Seller', 'Featured', 'Special Offer'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{ fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '0.9rem', color: activeTab === tab ? 'var(--pink)' : 'var(--gray)', borderBottom: activeTab === tab ? '2px solid var(--pink)' : '2px solid transparent', paddingBottom: '4px', transition: 'all 0.2s', background: 'none', border: 'none', borderBottom: activeTab === tab ? '2px solid var(--pink)' : '2px solid transparent', cursor: 'pointer' }}>
                {tab}
              </button>
            ))}
          </div>
          <div className="products-grid">
            {latestProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/products" className="btn-primary">View All Products <ArrowRight size={16} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '6px' }} /></Link>
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">What Hekto Offers!</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {[
              { Icon: HeadphonesIcon, title: '24/7 Support', desc: 'Our dedicated team is here to help you around the clock with any questions or concerns.' },
              { Icon: Truck, title: 'Free Shipping', desc: 'Enjoy free delivery on all orders over $200. We deliver nationwide with care.' },
              { Icon: Shield, title: 'Quality Guarantee', desc: 'Every piece is inspected and backed by our comprehensive quality guarantee.' },
              { Icon: RefreshCw, title: 'Easy Returns', desc: '30-day hassle-free returns. Not happy? We\'ll make it right, no questions asked.' },
            ].map(({ Icon, title, desc }) => (
              <div key={title} style={{ padding: '28px 24px', border: '1px solid #f0f0f0', borderRadius: '8px', textAlign: 'center', transition: 'var(--transition)' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow)'; e.currentTarget.style.borderColor = 'var(--pink)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#f0f0f0'; }}>
                <div style={{ width: '56px', height: '56px', background: 'var(--light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'var(--purple)' }}>
                  <Icon size={24} />
                </div>
                <h4 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', marginBottom: '8px' }}>{title}</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--gray)', lineHeight: '1.6' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature banner */}
      <section style={{ background: 'linear-gradient(135deg, #f8f6ff 0%, #e8e2ff 100%)', padding: '80px 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ width: '380px', height: '380px', borderRadius: '50%', background: 'rgba(126,51,224,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&h=400&fit=crop" alt="Feature" style={{ width: '320px', height: '320px', objectFit: 'cover', borderRadius: '8px', boxShadow: 'var(--shadow-lg)' }} />
              </div>
            </div>
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-head)', color: 'var(--pink)', fontWeight: 600, marginBottom: '12px' }}>Unique Features Of Latest &</p>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--blue)', lineHeight: 1.2, marginBottom: '24px' }}>Trending Products</h2>
            {['All products are curated by certified interior designers', 'Premium materials sourced from sustainable suppliers worldwide', 'Every piece backed by our lifetime craftsmanship warranty'].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '14px' }}>
                <Star size={16} style={{ color: 'var(--pink)', flexShrink: 0, marginTop: '3px' }} fill="var(--pink)" />
                <p style={{ fontSize: '0.9rem', color: 'var(--gray)', lineHeight: '1.6' }}>{item}</p>
              </div>
            ))}
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '24px' }}>
              <Link to="/products" className="btn-primary">Add To Cart</Link>
              <div>
                <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', fontSize: '0.9rem' }}>$68 Velvet Sofa</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>Limited Edition</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="section" style={{ background: 'var(--light)' }}>
        <div className="container">
          <h2 className="section-title">Trending Products</h2>
          <div className="products-grid">
            {trendingProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginTop: '40px' }}>
            {/* Discount banners */}
            {[
              { bg: '#2C2C2C', label: '23% off in all products', sub: 'Shop Now', img: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=150&h=150&fit=crop' },
              { bg: '#F5A623', label: '23% off in all products', sub: 'View Collection', img: 'https://images.unsplash.com/photo-1499933374294-4584851b56e7?w=150&h=150&fit=crop' },
            ].map((b, i) => (
              <div key={i} style={{ background: b.bg, borderRadius: '8px', padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', overflow: 'hidden' }}>
                <div>
                  <p style={{ fontFamily: 'var(--font-head)', color: 'white', fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>{b.label}</p>
                  <Link to="/products" style={{ color: 'var(--cyan)', fontFamily: 'var(--font-head)', fontSize: '0.85rem', fontWeight: 600 }}>{b.sub}</Link>
                </div>
                <img src={b.img} alt="" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px', marginLeft: 'auto' }} />
              </div>
            ))}
            <div style={{ background: 'white', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {products.slice(3, 6).map(p => (
                <div key={p.id} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <img src={p.image} alt={p.name} style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px' }} />
                  <div>
                    <p style={{ fontFamily: 'var(--font-head)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--blue)' }}>{p.name}</p>
                    <p style={{ color: 'var(--pink)', fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.85rem' }}>${p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Discount */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Discount Item</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-head)', color: 'var(--pink)', fontWeight: 600, marginBottom: '12px' }}>20% Discount Of All Products</p>
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '2rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '16px' }}>Eames Sofa Compact</h3>
              <p style={{ color: 'var(--gray)', lineHeight: '1.7', marginBottom: '24px', fontSize: '0.95rem' }}>
                Experience the pinnacle of mid-century modern design. The Eames Sofa Compact redefines what it means to live beautifully — form meets function in every carefully considered curve.
              </p>
              {['Material: Premium Italian leather', 'Dimensions: 72"W × 32"D × 34"H', 'Weight Capacity: 600 lbs', 'Warranty: Lifetime structural guarantee'].map(f => (
                <div key={f} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
                  <span style={{ color: 'var(--pink)', fontWeight: 700, fontSize: '1.2rem' }}>✓</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--gray)' }}>{f}</span>
                </div>
              ))}
              <Link to="/products" className="btn-primary" style={{ marginTop: '16px', display: 'inline-block' }}>Shop Now</Link>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ width: '340px', height: '340px', borderRadius: '50%', background: 'rgba(251,46,134,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop" alt="Discount" style={{ width: '300px', height: '300px', objectFit: 'cover', borderRadius: '8px', boxShadow: 'var(--shadow-lg)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Categories */}
      <section className="section" style={{ background: 'var(--light)' }}>
        <div className="container">
          <h2 className="section-title">Top Categories</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '24px' }}>
            {['Chair', 'Sofa', 'Table', 'Storage', 'Lighting', 'Bedroom'].map((cat, i) => {
              const p = products.find(p => p.category === cat);
              return (
                <Link key={cat} to={`/products?category=${cat}`}
                  style={{ background: 'white', borderRadius: '8px', overflow: 'hidden', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', transition: 'var(--transition)', display: 'block' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; }}>
                  {p && <img src={p.image} alt={cat} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />}
                  <div style={{ padding: '12px' }}>
                    <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', fontSize: '0.9rem' }}>{cat}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--pink)', marginTop: '2px' }}>{products.filter(p => p.category === cat).length} items</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
        @media (max-width: 768px) {
          section > .container { grid-template-columns: 1fr !important; }
          h1 { font-size: 1.8rem !important; }
        }
      `}</style>
    </main>
  );
}
