/** Format number as Indian-locale currency */
export const fmt   = n  => '₹' + n.toLocaleString('en-IN');

/** Discount percentage off original price */
export const pct   = p  => p.orig ? Math.round((1 - p.price / p.orig) * 100) : 0;

/** Star-string from numeric rating */
export const stars = r  => Array.from({ length: 5 }, (_, i) => i < Math.floor(r) ? '★' : '☆').join('');

/** CSS class for stock level */
export const sCls  = s  => s === 0 ? 'pp-stock-out' : s <= 5 ? 'pp-stock-low' : 'pp-stock-in';

/** Human-readable stock label */
export const sTxt  = s  => s === 0 ? 'Out of stock' : s <= 5 ? `Only ${s} left` : 'In stock';
