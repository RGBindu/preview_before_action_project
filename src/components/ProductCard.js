/**
 * ProductCard
 *
 * Individual product tile + orchestrates the quick-details popup lifecycle.
 *
 * Ticket coverage:
 *   AC-4  — 400 ms hover delay before popup appears
 *   AC-6  — smart viewport-aware popup side (left vs right)
 *   AC-7  — popup closes on mouse-leave (200 ms grace) and Escape key
 *   AC-8  — no popup when already on the product detail page
 *   Section 7 — focus trap inside popup when opened via keyboard
 */
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { fmt, pct, stars } from '../utils/helpers';
import { fetchPreview } from '../utils/apiService';
import ProductPopup from './ProductPopup';

function ProductCard({ product, onAddCart, onWishlist }) {
  const [popOpen, setPopOpen] = useState(false);
  const [popSide, setPopSide] = useState('right');
  const [loaded,  setLoaded]  = useState(false);
  const [loading, setLoading] = useState(false);
  const [wished,  setWished]  = useState(false);

  const wrapRef = useRef(null);
  const popRef  = useRef(null);
  const enterT  = useRef(null);
  const leaveT  = useRef(null);

  const d = pct(product);

  // ── AC-6: Smart left/right placement ──────────────────────────────────────
  const smartSide = useCallback(() => {
    if (!wrapRef.current) return 'right';
    const rect = wrapRef.current.getBoundingClientRect();
    return window.innerWidth - rect.right >= 320 + 12 ? 'right'
         : rect.left               >= 320 + 12 ? 'left'
         : 'right';
  }, []);

  // ── Lazy-load popup data with skeleton ─────────────────────────────────────
  const lazyLoad = useCallback(async () => {
    if (loaded) return;
    setLoading(true);
    await fetchPreview(product.id);
    setLoading(false);
    setLoaded(true);
  }, [loaded, product.id]);

  const openPop = useCallback(() => {
    setPopSide(smartSide());
    setPopOpen(true);
    lazyLoad();
  }, [smartSide, lazyLoad]);

  const closePop = useCallback(() => setPopOpen(false), []);

  // ── AC-7: Escape key ───────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') closePop(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closePop]);

  // ── Section 7: Focus trap inside popup when opened via keyboard ────────────
  useEffect(() => {
    if (!popOpen || !popRef.current) return;
    const focusable = popRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    first.focus();
    const trap = e => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', trap);
    return () => document.removeEventListener('keydown', trap);
  }, [popOpen]);

  // ── AC-4 & AC-8: Hover enter/leave handlers ────────────────────────────────
  const onEnter = () => {
    // AC-8: suppress when already on the PDP
    if (window.location.pathname.includes(`/products/${product.id}`)) return;
    clearTimeout(leaveT.current);
    enterT.current = setTimeout(openPop, 400); // AC-4: 400 ms delay
  };

  const onLeave = () => {
    clearTimeout(enterT.current);
    leaveT.current = setTimeout(closePop, 200); // AC-7: 200 ms grace
  };

  const toggleWish = e => {
    e.stopPropagation();
    const next = !wished;
    setWished(next);
    onWishlist(product.name, next);
  };

  // Enrich product with loading flag so ProductPopup can toggle skeleton
  const popupProduct = { ...product, _loaded: loaded && !loading };

  return (
    <div className="card-wrap" ref={wrapRef}>

      {/* ── Product tile ── */}
      <div
        className="card"
        tabIndex={0}
        aria-label={`${product.brand} ${product.name}, ${fmt(product.price)}`}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
      >
        <div className="cimg" style={{ background: product.bg }}>
          {product.emoji}
          {d > 0 && <span className="cdiscount">{d}% off</span>}
          <button
            className={`cwish${wished ? ' on' : ''}`}
            onClick={toggleWish}
            aria-label={`Add ${product.name} to wishlist`}
          >
            {wished ? '♥' : '♡'}
          </button>
        </div>

        <div className="cbody">
          <div className="cbrand">{product.brand}</div>
          <div className="cname">{product.name}</div>
          <div className="cprow">
            <span className="cprice">{fmt(product.price)}</span>
            {product.orig > 0 && <span className="corig">{fmt(product.orig)}</span>}
          </div>
          <div>
            <span className="cstars">{stars(product.rating)}</span>
            <span className="crc">{product.rating} ({product.reviews.toLocaleString()})</span>
          </div>
        </div>

        <div className="cfoot">
          <button
            className="bcart"
            onClick={e => { e.stopPropagation(); onAddCart(product.name); }}
            aria-label={`Add ${product.name} to cart`}
          >
             Add to cart
          </button>
        </div>
      </div>

      {/* ── Quick-details popup ── */}
      <ProductPopup
        product={popupProduct}
        side={popSide}
        open={popOpen}
        onAddCart={onAddCart}
        popRef={popRef}
        onMouseEnter={() => clearTimeout(leaveT.current)}
        onMouseLeave={onLeave}
      />
    </div>
  );
}

export default ProductCard;
