// ── Feature Flag (replace with LaunchDarkly SDK in production) ──
export const PREVIEW_HOVER_ENABLED = true;

// ── Product catalogue ──
export const PRODUCTS = [
  { id: 1, brand: 'Nike',    name: 'Air Stride Pro',    emoji: '👟', bg: '#E6F1FB', price: 2499,  orig: 3299,  rating: 4.3, reviews: 1240, stock: 18,  delivery: '2–3 days', desc: 'Lightweight running shoes with memory foam insole and breathable mesh upper.' },
  { id: 2, brand: 'Sony',    name: 'WH-1000XM5',        emoji: '🎧', bg: '#FAEEDA', price: 19999, orig: 24999, rating: 4.8, reviews: 3870, stock: 5,   delivery: '1–2 days', desc: 'Industry-leading noise cancellation, 30hr battery and multipoint Bluetooth connection.' },
  { id: 3, brand: 'EpiSoft', name: 'Vitamin C Serum',   emoji: '🧴', bg: '#EAF3DE', price: 599,   orig: 0,     rating: 4.1, reviews: 587,  stock: 120, delivery: '3–4 days', desc: '10% vitamin C serum with hyaluronic acid. Brightens skin tone in 3–4 weeks.' },
  { id: 4, brand: 'Fossil',  name: 'Hybrid Smartwatch', emoji: '⌚', bg: '#FBEAF0', price: 8999,  orig: 11999, rating: 4.5, reviews: 920,  stock: 2,   delivery: 'Same day',  desc: 'Classic analog design with smart notifications and 2-week battery life.' },
];

// ── Action button definitions ──
export const ACTION_BUTTONS = [
  { id: 'del', label: ' Delete',         cls: 'del', tipTitle: 'Delete item',           tipDesc: 'Permanently removes the selected item and all its associated data. This action cannot be undone.', warn: 'Cannot be undone', tipBg: '#fff0f0fd' },
  { id: 'arc', label: ' Archive',        cls: 'arc', tipTitle: 'Archive item',          tipDesc: 'Hides this item from the storefront. You can restore it anytime from the Archive section.',        warn: '',               tipBg: '#fffbf0'   },
  { id: 'pub', label: ' Publish',        cls: 'pub', tipTitle: 'Publish to storefront', tipDesc: 'Makes selected items live immediately. Customers will see them within 2 minutes.',                 warn: '',               tipBg: '#f0fdf4'   },
  { id: 'dsc', label: ' Apply Discount', cls: 'dsc', tipTitle: 'Apply discount rule',   tipDesc: 'Applies the active promotion to selected items. Prices update on the next sync cycle.',           warn: '',               tipBg: '#f5f5f5'   },
];
