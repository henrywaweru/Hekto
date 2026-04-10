import { useState } from 'react';
import { blogs } from '../data/products';
import { Clock, User, Tag, X } from 'lucide-react';

export default function Blog() {
  const [selected, setSelected] = useState(null);

  if (selected) {
    return (
      <main>
        <div style={{ background: 'var(--light)', padding: '48px 0' }}>
          <div className="container">
            <button onClick={() => setSelected(null)} style={{ color: 'var(--pink)', fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px', background: 'none', border: 'none', cursor: 'pointer' }}>
              ← Back to Blog
            </button>
            <span style={{ background: 'var(--pink)', color: 'white', fontSize: '0.75rem', fontFamily: 'var(--font-head)', fontWeight: 700, padding: '4px 12px', borderRadius: '20px' }}>{selected.category}</span>
            <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '2.4rem', fontWeight: 700, color: 'var(--blue)', marginTop: '16px', lineHeight: 1.2, maxWidth: '720px' }}>{selected.title}</h1>
            <div style={{ display: 'flex', gap: '24px', marginTop: '16px', flexWrap: 'wrap' }}>
              {[{ Icon: User, text: selected.author }, { Icon: Clock, text: selected.date }, { Icon: Tag, text: selected.readTime }].map(({ Icon, text }) => (
                <span key={text} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gray)', fontSize: '0.88rem' }}>
                  <Icon size={14} /> {text}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="container" style={{ padding: '60px 24px', maxWidth: '800px' }}>
          <img src={selected.image} alt={selected.title} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '12px', marginBottom: '40px', boxShadow: 'var(--shadow-lg)' }} />
          <div style={{ fontSize: '1.05rem', lineHeight: '1.85', color: 'var(--text)' }}>
            {selected.content.split('. ').map((sentence, i) => (
              sentence.trim() && <p key={i} style={{ marginBottom: '16px' }}>{sentence.trim()}{sentence.trim().endsWith('.') ? '' : '.'}</p>
            ))}
          </div>

          {/* Author box */}
          <div style={{ background: 'var(--light)', borderRadius: '12px', padding: '28px', display: 'flex', gap: '20px', alignItems: 'flex-start', marginTop: '40px' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'var(--font-head)', fontSize: '1.2rem', fontWeight: 700, flexShrink: 0 }}>
              {selected.author[0]}
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', marginBottom: '4px' }}>{selected.author}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray)', lineHeight: '1.6' }}>Expert writer at Hekto with over 10 years of experience in interior design and furniture curation. Passionate about helping people create beautiful, functional homes.</p>
            </div>
          </div>

          {/* Related posts */}
          <div style={{ marginTop: '60px' }}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '24px' }}>Related Articles</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {blogs.filter(b => b.id !== selected.id).slice(0, 2).map(b => (
                <div key={b.id} onClick={() => setSelected(b)} style={{ cursor: 'pointer', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', transition: 'var(--transition)' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; }}>
                  <img src={b.image} alt={b.title} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                  <div style={{ padding: '16px' }}>
                    <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--blue)', lineHeight: '1.3' }}>{b.title}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--gray)', marginTop: '4px' }}>{b.readTime}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div style={{ background: 'var(--light)', padding: '48px 0' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '8px' }}>Our Blog</h1>
          <p style={{ color: 'var(--gray)', fontSize: '0.95rem' }}>Home → <span style={{ color: 'var(--pink)' }}>Blog</span></p>
        </div>
      </div>

      <div className="container section">
        {/* Featured post */}
        <div onClick={() => setSelected(blogs[0])} style={{ cursor: 'pointer', background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow)', marginBottom: '48px', display: 'grid', gridTemplateColumns: '1fr 1fr', transition: 'var(--transition)' }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow)'; e.currentTarget.style.transform = ''; }}>
          <img src={blogs[0].image} alt={blogs[0].title} style={{ width: '100%', height: '360px', objectFit: 'cover' }} />
          <div style={{ padding: '40px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ background: 'var(--pink)', color: 'white', fontSize: '0.72rem', fontFamily: 'var(--font-head)', fontWeight: 700, padding: '3px 12px', borderRadius: '20px', width: 'fit-content', marginBottom: '16px' }}>Featured</span>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--blue)', lineHeight: 1.2, marginBottom: '12px' }}>{blogs[0].title}</h2>
            <p style={{ color: 'var(--gray)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '20px' }}>{blogs[0].excerpt}</p>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
              {[{ Icon: User, text: blogs[0].author }, { Icon: Clock, text: blogs[0].readTime }].map(({ Icon, text }) => (
                <span key={text} style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--gray)', fontSize: '0.82rem' }}><Icon size={12} />{text}</span>
              ))}
            </div>
            <span style={{ color: 'var(--pink)', fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.9rem' }}>Read Article →</span>
          </div>
        </div>

        {/* Blog grid */}
        <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '32px' }}>Latest Articles</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '28px' }}>
          {blogs.slice(1).map(blog => (
            <article key={blog.id} onClick={() => setSelected(blog)}
              style={{ background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', cursor: 'pointer', transition: 'var(--transition)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; }}>
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img src={blog.image} alt={blog.title} style={{ width: '100%', height: '220px', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                <span style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--blue)', color: 'white', fontSize: '0.7rem', fontFamily: 'var(--font-head)', fontWeight: 700, padding: '3px 10px', borderRadius: '20px' }}>{blog.category}</span>
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
                  {[{ Icon: User, text: blog.author }, { Icon: Clock, text: blog.readTime }].map(({ Icon, text }) => (
                    <span key={text} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--gray)', fontSize: '0.78rem' }}><Icon size={11} />{text}</span>
                  ))}
                </div>
                <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--blue)', lineHeight: 1.3, marginBottom: '10px' }}>{blog.title}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--gray)', lineHeight: '1.6', marginBottom: '16px' }}>{blog.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--gray)', fontSize: '0.8rem' }}>{blog.date}</span>
                  <span style={{ color: 'var(--pink)', fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.85rem' }}>Read More →</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div style={{ background: 'linear-gradient(135deg, var(--blue) 0%, var(--purple) 100%)', borderRadius: '16px', padding: '60px', textAlign: 'center', marginTop: '64px', color: 'white' }}>
          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', fontWeight: 700, marginBottom: '12px' }}>Never Miss an Article</h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '28px', fontSize: '0.95rem' }}>Subscribe to get the latest design tips, furniture guides, and home inspiration delivered to your inbox.</p>
          <div style={{ display: 'flex', gap: '0', maxWidth: '440px', margin: '0 auto' }}>
            <input placeholder="Enter your email..." style={{ flex: 1, padding: '14px 20px', border: 'none', borderRadius: '4px 0 0 4px', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9rem' }} />
            <button className="btn-primary" style={{ borderRadius: '0 4px 4px 0', padding: '14px 28px', whiteSpace: 'nowrap' }}>Subscribe</button>
          </div>
        </div>
      </div>
    </main>
  );
}
