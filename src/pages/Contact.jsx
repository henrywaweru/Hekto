import { useState } from 'react';
import { testimonials } from '../data/products';
import { MapPin, Phone, Mail, Clock, Send, Star } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }
  };

  return (
    <main>
      {/* Header */}
      <div style={{ background: 'var(--light)', padding: '48px 0' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '8px' }}>Contact Us</h1>
          <p style={{ color: 'var(--gray)', fontSize: '0.95rem' }}>Home → <span style={{ color: 'var(--pink)' }}>Contact</span></p>
        </div>
      </div>

      {/* Contact section */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '60px', alignItems: 'start' }}>
            {/* Info */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '8px' }}>Get In Touch</h2>
              <p style={{ color: 'var(--pink)', fontFamily: 'var(--font-head)', fontWeight: 600, marginBottom: '20px' }}>We'd love to hear from you</p>
              <p style={{ color: 'var(--gray)', lineHeight: '1.7', marginBottom: '36px', fontSize: '0.95rem' }}>
                Whether you have a question about our products, need help with your order, or just want to say hello — our team is here and ready to help. Reach out through any channel that works best for you.
              </p>

              {[
                { Icon: MapPin, title: 'Our Showroom', details: ['17 Princess Road', 'London, UK W12 4EF'] },
                { Icon: Phone, title: 'Call Us', details: ['+1 (234) 567-890', '+1 (234) 567-891'] },
                { Icon: Mail, title: 'Email Us', details: ['hello@hekto.com', 'support@hekto.com'] },
                { Icon: Clock, title: 'Business Hours', details: ['Mon-Fri: 9am - 6pm', 'Sat-Sun: 10am - 4pm'] },
              ].map(({ Icon, title, details }) => (
                <div key={title} style={{ display: 'flex', gap: '16px', marginBottom: '28px', alignItems: 'flex-start' }}>
                  <div style={{ width: '48px', height: '48px', background: 'var(--light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--purple)', flexShrink: 0 }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', marginBottom: '4px' }}>{title}</p>
                    {details.map(d => <p key={d} style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>{d}</p>)}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div style={{ background: 'var(--light)', borderRadius: '12px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '32px', border: '2px dashed #e0e0e0', color: 'var(--gray)' }}>
                <div style={{ textAlign: 'center' }}>
                  <MapPin size={32} style={{ margin: '0 auto 8px', color: 'var(--pink)' }} />
                  <p style={{ fontFamily: 'var(--font-head)', fontWeight: 600 }}>Hekto Showroom</p>
                  <p style={{ fontSize: '0.85rem' }}>17 Princess Road, London W12</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '48px', boxShadow: 'var(--shadow)' }}>
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '8px' }}>Send Us a Message</h3>
              <p style={{ color: 'var(--gray)', fontSize: '0.9rem', marginBottom: '32px' }}>Fill out the form and we'll get back to you within 24 hours.</p>

              {sent && (
                <div style={{ background: '#d4edda', color: '#155724', padding: '16px 20px', borderRadius: '8px', marginBottom: '24px', fontFamily: 'var(--font-head)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px' }}>
                  ✓ Message sent! We'll be in touch soon.
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {[{ key: 'name', label: 'Your Name *', placeholder: 'John Doe' }, { key: 'email', label: 'Email Address *', placeholder: 'john@example.com' }].map(({ key, label, placeholder }) => (
                    <div key={key}>
                      <label style={{ display: 'block', fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--blue)', marginBottom: '6px' }}>{label}</label>
                      <input value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                        placeholder={placeholder} type={key === 'email' ? 'email' : 'text'} required={key !== 'subject'}
                        style={{ width: '100%', padding: '12px 14px', border: '1px solid #e0e0e0', borderRadius: '6px', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9rem', transition: 'border-color 0.2s', color: 'var(--text)' }}
                        onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                        onBlur={e => e.target.style.borderColor = '#e0e0e0'} />
                    </div>
                  ))}
                </div>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--blue)', marginBottom: '6px' }}>Subject</label>
                  <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                    placeholder="How can we help?"
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #e0e0e0', borderRadius: '6px', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9rem', transition: 'border-color 0.2s', color: 'var(--text)' }}
                    onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                    onBlur={e => e.target.style.borderColor = '#e0e0e0'} />
                </div>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--blue)', marginBottom: '6px' }}>Message *</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us more about your inquiry..." rows={5} required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #e0e0e0', borderRadius: '6px', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9rem', resize: 'vertical', transition: 'border-color 0.2s', color: 'var(--text)' }}
                    onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                    onBlur={e => e.target.style.borderColor = '#e0e0e0'} />
                </div>
                <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px', fontSize: '1rem' }}>
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 className="section-title" style={{ marginBottom: '8px' }}>What Our Customers Say</h2>
            <p style={{ color: 'var(--gray)', fontSize: '0.95rem' }}>Don't just take our word for it — hear from our happy customers</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {testimonials.map(t => (
              <div key={t.id} style={{ background: 'white', borderRadius: '12px', padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', transition: 'var(--transition)', position: 'relative' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; }}>
                {/* Quote mark */}
                <div style={{ position: 'absolute', top: '20px', right: '24px', fontSize: '4rem', color: 'var(--light)', fontFamily: 'Georgia, serif', lineHeight: 1, userSelect: 'none' }}>"</div>
                
                {/* Stars */}
                <div style={{ display: 'flex', gap: '3px', marginBottom: '16px' }}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={16} fill={i < t.rating ? 'var(--pink)' : 'none'} color={i < t.rating ? 'var(--pink)' : '#ccc'} />
                  ))}
                </div>

                <p style={{ color: 'var(--gray)', lineHeight: '1.7', fontSize: '0.92rem', marginBottom: '24px', fontStyle: 'italic', position: 'relative', zIndex: 1 }}>
                  "{t.text}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src={t.avatar} alt={t.name} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--light)' }} />
                  <div>
                    <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', fontSize: '0.9rem' }}>{t.name}</p>
                    <p style={{ color: 'var(--pink)', fontSize: '0.8rem', fontFamily: 'var(--font-head)', fontWeight: 600 }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginTop: '64px' }}>
            {[
              { value: '50K+', label: 'Happy Customers' },
              { value: '10K+', label: 'Products Sold' },
              { value: '4.9★', label: 'Average Rating' },
              { value: '99%', label: 'Satisfaction Rate' },
            ].map(({ value, label }) => (
              <div key={label} style={{ textAlign: 'center', background: 'white', padding: '32px 20px', borderRadius: '12px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                <p style={{ fontFamily: 'var(--font-head)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--pink)', marginBottom: '4px' }}>{value}</p>
                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`@media (max-width: 768px) { .container > div { grid-template-columns: 1fr !important; } }`}</style>
    </main>
  );
}
