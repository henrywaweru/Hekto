import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, User, Mail, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
  const [mode, setMode] = useState('login'); // login | signup
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, login, signup } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return (
      <main style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--light)' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '56px 48px', maxWidth: '420px', width: '100%', textAlign: 'center', boxShadow: 'var(--shadow)' }}>
          <div style={{ width: '72px', height: '72px', background: 'var(--light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--purple)' }}>
            <User size={32} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '8px' }}>Welcome back, {user.name}!</h2>
          <p style={{ color: 'var(--gray)', marginBottom: '32px' }}>You're signed in as {user.email}</p>
          <Link to="/products" className="btn-primary" style={{ display: 'block', textAlign: 'center', marginBottom: '12px' }}>Continue Shopping</Link>
          <Link to="/" style={{ color: 'var(--gray)', fontSize: '0.9rem', fontFamily: 'var(--font-head)' }}>← Back to Home</Link>
        </div>
      </main>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      if (mode === 'login') {
        const result = login(form.email, form.password);
        if (result.success) navigate('/');
        else setError('Invalid email or password. Please try again.');
      } else {
        if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
        const result = signup(form.name, form.email, form.password);
        if (result.success) navigate('/');
        else setError(result.error);
      }
    }, 600);
  };

  const inputStyle = {
    width: '100%', padding: '13px 14px 13px 44px', border: '1px solid #e0e0e0',
    borderRadius: '8px', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9rem',
    transition: 'border-color 0.2s', color: 'var(--text)', background: '#fafafa'
  };

  return (
    <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg, var(--light) 0%, #e8e2ff 100%)', padding: '60px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', maxWidth: '900px', width: '100%', margin: '0 auto', background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
        {/* Left: Decorative */}
        <div style={{ background: 'linear-gradient(135deg, var(--blue) 0%, var(--purple) 100%)', padding: '60px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: 'white' }}>
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '2.2rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '20px' }}>
            {mode === 'login' ? 'Welcome Back to Hekto' : 'Join the Hekto Family'}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', marginBottom: '32px', fontSize: '0.95rem' }}>
            {mode === 'login'
              ? 'Sign in to access your wishlist, order history, and exclusive member offers.'
              : 'Create an account to enjoy exclusive deals, track your orders, and get personalized recommendations.'}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['Free shipping on first order', 'Early access to new arrivals', 'Member-only discounts', 'Easy returns & exchanges'].map(b => (
              <div key={b} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <span style={{ color: 'var(--pink)', fontWeight: 700, fontSize: '1.1rem' }}>✓</span>
                <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)' }}>{b}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '40px' }}>
            <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=300&h=200&fit=crop" alt="" style={{ width: '100%', borderRadius: '12px', opacity: 0.7 }} />
          </div>
        </div>

        {/* Right: Form */}
        <div style={{ padding: '60px 48px' }}>
          <div style={{ display: 'flex', gap: '0', marginBottom: '36px', border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden' }}>
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); }}
                style={{ flex: 1, padding: '12px', fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.9rem', background: mode === m ? 'var(--blue)' : 'white', color: mode === m ? 'white' : 'var(--gray)', border: 'none', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize' }}>
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '24px' }}>
            {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
          </h3>

          {error && (
            <div style={{ background: '#ffeaea', color: '#c0392b', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.88rem', fontFamily: 'var(--font-head)', fontWeight: 600 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {mode === 'signup' && (
              <div style={{ position: 'relative' }}>
                <User size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Full Name" required style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                  onBlur={e => e.target.style.borderColor = '#e0e0e0'} />
              </div>
            )}
            <div style={{ position: 'relative' }}>
              <Mail size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="Email Address" required style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                onBlur={e => e.target.style.borderColor = '#e0e0e0'} />
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
              <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="Password (min 6 chars)" required style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                onBlur={e => e.target.style.borderColor = '#e0e0e0'} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)', background: 'none', border: 'none', cursor: 'pointer' }}>
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {mode === 'signup' && (
              <div style={{ position: 'relative' }}>
                <Lock size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                <input type="password" value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })}
                  placeholder="Confirm Password" required style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                  onBlur={e => e.target.style.borderColor = '#e0e0e0'} />
              </div>
            )}

            {mode === 'login' && (
              <div style={{ textAlign: 'right', marginTop: '-8px' }}>
                <a href="#" style={{ color: 'var(--purple)', fontSize: '0.85rem', fontFamily: 'var(--font-head)', fontWeight: 600 }}>Forgot password?</a>
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ padding: '14px', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }} disabled={loading}>
              {loading ? 'Please wait...' : <>{mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={18} /></>}
            </button>
          </form>

          {/* Demo hint */}
          <div style={{ background: 'var(--light)', borderRadius: '8px', padding: '12px 16px', marginTop: '20px', fontSize: '0.82rem', color: 'var(--gray)' }}>
            <strong style={{ color: 'var(--blue)' }}>Demo hint:</strong> Use any email with 6+ character password
          </div>

          <p style={{ textAlign: 'center', marginTop: '24px', color: 'var(--gray)', fontSize: '0.9rem' }}>
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}
              style={{ color: 'var(--purple)', fontWeight: 700, fontFamily: 'var(--font-head)', background: 'none', border: 'none', cursor: 'pointer' }}>
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>

      <style>{`@media (max-width: 768px) { .container > div { grid-template-columns: 1fr !important; } }`}</style>
    </main>
  );
}
