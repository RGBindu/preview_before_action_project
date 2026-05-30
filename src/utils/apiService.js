import { PRODUCTS } from '../data/constants';

// ── In-memory cache with 60-second TTL (ticket Section 7) ──
const cache = new Map();

/**
 * Simulates GET /api/products/:id/preview
 * Replace the setTimeout body with a real fetch() call in production:
 *   const res  = await fetch(`/api/products/${id}/preview`);
 *   return res.json();
 */
export async function fetchPreview(id) {
  const now = Date.now();
  if (cache.has(id)) {
    const { data, ts } = cache.get(id);
    if (now - ts < 60_000) return data;
  }
  // Simulated 300 ms network latency
  await new Promise(r => setTimeout(r, 300));
  const data = PRODUCTS.find(p => p.id === id) ?? null;
  if (data) cache.set(id, { data, ts: now });
  return data;
}
