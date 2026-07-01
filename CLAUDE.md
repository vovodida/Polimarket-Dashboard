# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server with HMR (localhost:5173)
npm run build     # production build → dist/
npm run preview   # serve the dist/ build locally
npm run lint      # ESLint across all .js/.jsx files
```

There is no test suite.

## Architecture

This is a single-page React 19 + Vite 8 application with no routing, no external state library, and no API calls. **The entire UI lives in one file: `src/App.jsx`.**

### Data layer

All data is hardcoded as module-level constants at the top of `App.jsx`:

- `TRADERS` — 35 Polymarket wallets with 90-day stats (rank, winRate, roi90, pnl, tier, category, hot flag)
- `ALL_TIME` — top 10 all-time profitable wallets
- `CAT_ODDS` — per-category Kelly odds defaults (`{ Politics: 1.5, Crypto: 2.0, Finance: 0.15, Sports: 1.0, Arb: 0.05 }`)
- `KELLY_MODES` — four Kelly fraction presets (Full / ½ / ¼ / ⅒)

**To update trader data**, edit these arrays in `src/App.jsx`, then run `npm run build` and redeploy.

### State

All state is managed with `useState` in the single `App` component:

| State | Purpose |
|---|---|
| `tab` | Active tab (`"90d"` \| `"kelly"` \| `"all-time"` \| `"stats"`) |
| `sort` / `filter` / `search` | 90d tab controls |
| `selected` / `simData` | Trader modal + Monte Carlo sparkline data |
| `kellyMode` | Index into `KELLY_MODES` |
| `globalOdds` | Override for per-category odds (`null` = auto) |
| `bankroll` | Dollar amount for Kelly position sizing |
| `animated` | Triggers CSS bar animations after 100ms mount delay |

### Styling approach

There is **no CSS framework or CSS modules**. Styles are applied via:

1. **Inline `style` props** on every JSX element — the only source of layout and color
2. **A `<style>` tag injected inside the component** that defines utility class shorthands (`.rh`, `.tb`, `.sb`, `.cc`, `.kc`, `.kp`, `.mo`, `.mb`) and CSS animations (`.scan`, `.pulse`, `.blink`, `.bf`, `.si`)
3. Google Fonts loaded at runtime inside that same `<style>` tag (`Share Tech Mono`, `Chakra Petch`)

`App.css` and `src/index.css` exist from the Vite template but are not used for the application UI.

### Key utility functions

- `calcKelly(winRate, b)` — pure Kelly formula: `(b*p - q) / b`, returns 0 if negative
- `simulateGrowth(p, b, fAdj, rounds)` — Monte Carlo bankroll simulation for the sparkline in trader modals
- `fmt(n)` / `fmtPnl(n)` — number formatting helpers ($K, $M)
- `kellyColor(f)` — maps Kelly fraction to a risk color

### Color constants

`TIER_COLOR` and `CAT_COLOR` are plain objects mapping tier/category strings to hex colors. These are the canonical color source — update them here if tier/category colors need to change.

## Deployment

Build with `npm run build`, then deploy the `dist/` folder to any static host (Netlify drop, Vercel, GitHub Pages, Cloudflare Pages). See `DEPLOY.md` for hosting options.
