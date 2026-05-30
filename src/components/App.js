/**
 * App.js — root component
 *
 * Orchestrates layout only. All feature logic lives in sub-components.
 * Feature flag PREVIEW_HOVER_ENABLED gates the entire feature (ticket Section 8).
 */
import React, { useState, useRef, useCallback } from 'react';
import '../styles/variables.css';
import '../styles/App.css';

import { PREVIEW_HOVER_ENABLED, PRODUCTS, ACTION_BUTTONS } from '../data/constants';
import ActionButton from './ActionButton';
import ProductCard  from './ProductCard';

function App() {
  if (!PREVIEW_HOVER_ENABLED) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        Preview hover feature is disabled.
      </div>
    );
  }

  const [cartCount, setCartCount] = useState(0);
  const [toast,     setToast]     = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimer = useRef(null);

  const showToast = useCallback(msg => {
    setToast(msg);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 2200);
  }, []);

  const addToCart  = name  => { setCartCount(c => c + 1); showToast(`${name.split(' ')[0]} added to cart`); };
  const onWishlist = (name, added) => showToast(added ? `${name.split(' ')[0]} wishlisted` : 'Removed from wishlist');
  const onAction   = label => showToast(`${label} — triggered`);

  return (
    <>
      {/* ── Header ── */}
      <header className="store-header">
        <div>
          <h1 className="store-title">Summer collection</h1>
          <p className="store-sub">Showing 4 of 128 products</p>
        </div>
        <div className="header-actions">
          <button className="ib" aria-label="Search">🔍</button>
          <button className="ib" aria-label="Filter">⚙️</button>
          <button className="ib" aria-label="Cart">
            🛒 <span className="cart-badge">{cartCount}</span>
          </button>
        </div>
      </header>

      {/* ── Action bar ── */}
      <div className="action-bar" role="toolbar" aria-label="Bulk actions">
        <span className="bar-lbl">Bulk actions:</span>
        {ACTION_BUTTONS.map(btn => (
          <ActionButton key={btn.id} btn={btn} onAction={onAction} />
        ))}
      </div>

      {/* ── Product grid ── */}
      <div className="grid">
        {PRODUCTS.map(p => (
          <ProductCard
            key={p.id}
            product={p}
            onAddCart={addToCart}
            onWishlist={onWishlist}
          />
        ))}
      </div>

      {/* ── Toast notification ── */}
      <div
        className={`toast${toastShow ? ' show' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </>
  );
}

export default App;
