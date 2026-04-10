import { useState } from 'react';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card">
      <div className="img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.tag && <span className="tag">{product.tag}</span>}
        <div className="card-actions">
          <button className="icon-btn" onClick={handleAdd} title="Add to cart"><ShoppingCart size={15} /></button>
          <button className="icon-btn" onClick={() => setWished(!wished)} title="Wishlist" style={wished ? { background: 'var(--pink)', color: 'white' } : {}}>
            <Heart size={15} fill={wished ? 'currentColor' : 'none'} />
          </button>
          <button className="icon-btn" title="Quick view"><Eye size={15} /></button>
        </div>
      </div>
      <div className="card-body">
        <p className="card-name">{product.name}</p>
        <div className="card-price">
          <span className="price-new">${product.price.toFixed(2)}</span>
          {product.oldPrice && <span className="price-old">${product.oldPrice.toFixed(2)}</span>}
        </div>
        <button
          className="add-to-cart-btn"
          onClick={handleAdd}
          style={added ? { background: '#27ae60' } : {}}
        >
          {added ? '✓ Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
