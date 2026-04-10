import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal, Grid, LayoutList, Search } from 'lucide-react';

export default function Products() {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState('grid');
  const [priceRange, setPriceRange] = useState(1000);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    if (search) setSearchQuery(search);
    if (category) setActiveCategory(category);
  }, [searchParams]);

  let filtered = products.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPrice = p.price <= priceRange;
    return matchCat && matchSearch && matchPrice;
  });

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortBy === 'name') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <main>
      {/* Page Header */}
      <div style={{ background: 'var(--light)', padding: '48px 0' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '8px' }}>Our Products</h1>
          <p style={{ color: 'var(--gray)', fontSize: '0.95rem' }}>Home → <span style={{ color: 'var(--pink)' }}>Products</span></p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '40px', alignItems: 'start' }}>
          {/* Sidebar */}
          <div style={{ position: 'sticky', top: '90px' }}>
            {/* Search */}
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', marginBottom: '12px', fontSize: '1rem' }}>Search</h4>
              <div style={{ display: 'flex', border: '1px solid #e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
                <input value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  placeholder="Search products..." style={{ flex: 1, padding: '10px 12px', border: 'none', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--text)' }} />
                <div style={{ padding: '10px 12px', background: 'var(--pink)', display: 'flex', alignItems: 'center' }}>
                  <Search size={16} color="white" />
                </div>
              </div>
            </div>

            {/* Categories */}
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', marginBottom: '12px', fontSize: '1rem' }}>Categories</h4>
              {categories.map(cat => (
                <button key={cat} onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: '8px 0', border: 'none', background: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: activeCategory === cat ? 'var(--pink)' : 'var(--gray)', cursor: 'pointer', borderBottom: '1px solid #f5f5f5', transition: 'color 0.2s', fontWeight: activeCategory === cat ? 700 : 400 }}>
                  <span>{cat}</span>
                  <span style={{ background: activeCategory === cat ? 'var(--pink)' : '#f0f0f0', color: activeCategory === cat ? 'white' : 'var(--gray)', borderRadius: '20px', padding: '1px 8px', fontSize: '0.75rem' }}>
                    {cat === 'All' ? products.length : products.filter(p => p.category === cat).length}
                  </span>
                </button>
              ))}
            </div>

            {/* Price range */}
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', marginBottom: '12px', fontSize: '1rem' }}>Price Range</h4>
              <input type="range" min="20" max="1000" value={priceRange} onChange={e => { setPriceRange(+e.target.value); setCurrentPage(1); }}
                style={{ width: '100%', accentColor: 'var(--pink)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.85rem', color: 'var(--gray)', fontFamily: 'var(--font-head)' }}>
                <span>$0</span>
                <span style={{ color: 'var(--pink)', fontWeight: 700 }}>Up to ${priceRange}</span>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h4 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', marginBottom: '12px', fontSize: '1rem' }}>Tags</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['New', 'Sale', 'Premium', 'Hot', 'Trending'].map(tag => (
                  <span key={tag} style={{ padding: '4px 12px', border: '1px solid #e0e0e0', borderRadius: '20px', fontSize: '0.8rem', color: 'var(--gray)', cursor: 'pointer', transition: 'var(--transition)', fontFamily: 'var(--font-head)' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--pink)'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = 'var(--pink)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gray)'; e.currentTarget.style.borderColor = '#e0e0e0'; }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            {/* Toolbar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
              <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>
                Showing <strong style={{ color: 'var(--blue)' }}>{filtered.length}</strong> results
                {searchQuery && <> for "<strong style={{ color: 'var(--pink)' }}>{searchQuery}</strong>"</>}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--gray)', fontFamily: 'var(--font-head)' }}>Sort:</label>
                  <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                    style={{ padding: '6px 12px', border: '1px solid #e0e0e0', borderRadius: '4px', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text)' }}>
                    <option value="default">Default</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name">Name A-Z</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button onClick={() => setView('grid')} style={{ padding: '6px', color: view === 'grid' ? 'var(--pink)' : 'var(--gray)', background: 'none', border: 'none', cursor: 'pointer' }}><Grid size={18} /></button>
                  <button onClick={() => setView('list')} style={{ padding: '6px', color: view === 'list' ? 'var(--pink)' : 'var(--gray)', background: 'none', border: 'none', cursor: 'pointer' }}><LayoutList size={18} /></button>
                </div>
              </div>
            </div>

            {paginated.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--gray)' }}>
                <Search size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
                <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.2rem', fontWeight: 600 }}>No products found</p>
                <p style={{ marginTop: '8px', fontSize: '0.9rem' }}>Try adjusting your filters or search term</p>
              </div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: view === 'grid' ? 'repeat(auto-fill, minmax(210px, 1fr))' : '1fr', gap: '24px' }}>
                  {paginated.map(p => view === 'grid' ? (
                    <ProductCard key={p.id} product={p} />
                  ) : (
                    <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '20px', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', transition: 'var(--transition)' }}
                      onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-lg)'}
                      onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'}>
                      <img src={p.image} alt={p.name} style={{ width: '160px', height: '140px', objectFit: 'cover' }} />
                      <div style={{ padding: '16px 16px 16px 0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          {p.tag && <span style={{ background: 'var(--pink)', color: 'white', fontSize: '0.7rem', fontFamily: 'var(--font-head)', fontWeight: 700, padding: '2px 10px', borderRadius: '20px', marginBottom: '8px', display: 'inline-block' }}>{p.tag}</span>}
                          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--blue)', marginBottom: '4px' }}>{p.name}</h3>
                          <p style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>{p.category}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <span style={{ color: 'var(--pink)', fontWeight: 700, fontFamily: 'var(--font-head)', fontSize: '1.1rem' }}>${p.price}</span>
                            {p.oldPrice && <span style={{ color: 'var(--gray)', textDecoration: 'line-through', fontSize: '0.85rem' }}>${p.oldPrice}</span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '40px' }}>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button key={page} onClick={() => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        style={{ width: '38px', height: '38px', borderRadius: '4px', border: '1px solid', borderColor: currentPage === page ? 'var(--pink)' : '#e0e0e0', background: currentPage === page ? 'var(--pink)' : 'white', color: currentPage === page ? 'white' : 'var(--blue)', fontFamily: 'var(--font-head)', fontWeight: 600, cursor: 'pointer', transition: 'var(--transition)' }}>
                        {page}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
