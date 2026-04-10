import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, updateQty, total, clearCart } = useCart();

  return (
    <>
      {/* Overlay */}
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
        zIndex: 1100, opacity: open ? 1 : 0, pointerEvents: open ? 'all' : 'none',
        transition: 'opacity 0.3s ease'
      }} />

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, height: '100vh', width: '420px', maxWidth: '95vw',
        background: 'white', zIndex: 1200, display: 'flex', flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '-8px 0 40px rgba(0,0,0,0.15)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px', borderBottom: '1px solid #f0f0f0', background: 'var(--blue)' }}>
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.2rem', fontWeight: 700, color: 'white', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} /> Shopping Cart ({items.length})
          </h2>
          <button onClick={onClose} style={{ color: 'white', display: 'flex', padding: '4px' }}>
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--gray)' }}>
              <ShoppingBag size={48} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
              <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 600 }}>Your cart is empty</p>
              <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>Add some beautiful furniture!</p>
              <Link to="/products" onClick={onClose} className="btn-primary" style={{ display: 'inline-block', marginTop: '24px' }}>
                Shop Now
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '12px', padding: '12px', border: '1px solid #f0f0f0', borderRadius: '8px', alignItems: 'center', background: '#fafafa' }}>
                  <img src={item.image} alt={item.name} style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--blue)', marginBottom: '4px' }}>{item.name}</p>
                    <p style={{ color: 'var(--pink)', fontWeight: 700, fontFamily: 'var(--font-head)', fontSize: '0.95rem' }}>${item.price.toFixed(2)}</p>
                    {/* Qty controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                      <button onClick={() => updateQty(item.id, item.qty - 1)}
                        style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'var(--light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue)', transition: 'var(--transition)' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--pink)'; e.currentTarget.style.color = 'white'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'var(--light)'; e.currentTarget.style.color = 'var(--blue)'; }}>
                        <Minus size={12} />
                      </button>
                      <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, minWidth: '20px', textAlign: 'center', color: 'var(--blue)' }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}
                        style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'var(--light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue)', transition: 'var(--transition)' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--pink)'; e.currentTarget.style.color = 'white'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'var(--light)'; e.currentTarget.style.color = 'var(--blue)'; }}>
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)' }}>${(item.price * item.qty).toFixed(2)}</p>
                    <button onClick={() => removeItem(item.id)} style={{ color: '#e74c3c', display: 'flex' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid #f0f0f0', background: '#fafafa' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ fontFamily: 'var(--font-head)', fontWeight: 600, color: 'var(--text)', fontSize: '1rem' }}>Total</span>
              <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', fontSize: '1.2rem' }}>${total.toFixed(2)}</span>
            </div>
            <button className="btn-primary" style={{ width: '100%', textAlign: 'center', padding: '14px', fontSize: '1rem' }}>
              Proceed to Checkout
            </button>
            <button onClick={clearCart} style={{ width: '100%', padding: '10px', marginTop: '8px', color: 'var(--gray)', fontFamily: 'var(--font-head)', fontSize: '0.85rem', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#e74c3c'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--gray)'}>
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
