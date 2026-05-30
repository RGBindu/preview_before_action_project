# Preview Before Action — FE-2025-0087

---

## How to Run

```bash
# Step 1 — Install dependencies
npm install

# Step 2 — Start the app
npm start

# Opens automatically at http://localhost:3000
```

## Project Structure

```
preview-before-action/
├── public/
│   ├── index.html
│   |
│   |
├── src/
│   ├── components/
│   │   ├── App.js            ← Root component / layout orchestrator
│   │   ├── ActionButton.js   ← Bulk action button + preview tooltip (AC-1, AC-2, AC-3)
│   │   ├── ProductCard.js    ← Product tile + popup lifecycle (AC-4, AC-6, AC-7, AC-8)
│   │   └── ProductPopup.js   ← Quick-details popup UI (AC-5)
│   ├── data/
│   │   └── constants.js      ← Feature flag, PRODUCTS, ACTION_BUTTONS
│   ├── utils/
│   │   ├── apiService.js     ← fetchPreview() + 60s in-memory cache
│   │   └── helpers.js        ← fmt, pct, stars, sCls, sTxt
│   ├── styles/
│   │   ├── variables.css     ← CSS custom properties (popup sizing, colours, animations)
│   │   └── App.css           ← All styles
│   └── index.js              ← Entry point
├── .gitignore
├── package.json
└── README.md
```

## Build for Production

```bash
npm run build
```
