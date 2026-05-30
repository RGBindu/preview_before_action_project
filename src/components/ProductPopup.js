/**
 * ProductPopup
 *
 * The quick-details panel that floats beside a product card.
 *
 * Ticket coverage:
 *   AC-5  — displays image, name, price, discount badge, rating, stock,
 *            1-line description, Add to Cart + View Details CTAs
 *   AC-6  — smart left/right positioning (caller passes `side` prop)
 *   AC-7  — closes on mouse-leave (grace period handled in ProductCard)
 *            and on Escape key (handled in ProductCard)
 *   Section 7 — role="dialog" + aria-modal + focus trap (trap managed in ProductCard)
 */
import React from 'react';
import { fmt, pct, stars, sCls, sTxt } from '../utils/helpers';

function ProductPopup({ product, side, open, onAddCart, onMouseEnter, onMouseLeave, popRef }) {
  const d = pct(product);

  return (
    <div
      ref={popRef}
      className={`ppop ${side}${open ? ' open' : ''}`}
      role="dialog"
      aria-label={`${product.name} quick details`}
      aria-modal="true"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Skeleton shown while data loads */}
      {!product._loaded && (
        <div className="pp-skeleton">
          <div className="skel" style={{ height: 80, width: 80, display: 'inline-block', marginBottom: 8 }} />
          <div className="skel" style={{ height: 14, width: '70%' }} />
          <div className="skel" style={{ height: 14, width: '50%', marginTop: 6 }} />
          <div className="skel" style={{ height: 36, marginTop: 10 }} />
        </div>
      )}

      {/* Real content — AC-5 */}
      {product._loaded && (
        <div className="pp-body">
          <div className="pp-thumb-row">
            <div className="pp-thumb" style={{ background: product.bg }}>{product.emoji}</div>
            <div className="pp-info">
              <div className="pp-name">{product.name}</div>
              <div className="pp-prow">
                <span className="pp-price">{fmt(product.price)}</span>
                {product.orig > 0 && (
                  <>
                    <span className="pp-orig">{fmt(product.orig)}</span>
                    <span className="pp-disc">{d}% off</span>
                  </>
                )}
              </div>
              <div>
                <span className="pp-stars">{stars(product.rating)}</span>
                <span className="pp-rc"> {product.rating} ({product.reviews.toLocaleString()})</span>
              </div>
            </div>
          </div>

          <hr className="pp-divider" />

          <div className="pp-row2">
            <span className={sCls(product.stock)}>{sTxt(product.stock)}</span>
          </div>

          <p className="pp-desc">{product.desc}</p>
          <div className="pp-del"> Delivery: {product.delivery}</div>

          <div className="pp-btns">
            <button className="pp-add" onClick={() => onAddCart(product.name)}>
               Add to cart
            </button>
            {/* Ghost "View Details" CTA — navigates to PDP (AC-8: PDP hides popup) */}
            <button className="pp-view">View details</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductPopup;
