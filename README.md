# leib-finance

A personal finance tracker with a game HUD aesthetic. You record financial snapshots on specific dates — ETF holdings, BTC in sats, cash — and the app builds a clearer picture of your net worth and portfolio composition over time.

Think less spreadsheet, more tycoon resource counter.

---

## Tech stack

| Layer | Tool |
|---|---|
| UI | React 18 + TypeScript |
| Styling | Tailwind CSS (custom dark HUD theme) |
| Desktop | Tauri v2 (Rust backend, WebView frontend) |
| State | Zustand |
| Database | SQLite via rusqlite *(Phase 2)* |
| Charts | Recharts *(Phase 5)* |
| BTC price | CoinGecko free API *(Phase 4)* |

---

## Getting started

**Prerequisites**
- Node.js ≥ 18
- Rust + Cargo (for the native desktop build)
- On Linux/WSL: `libwebkit2gtk-4.1-dev` and related GTK libs

**Frontend only (browser)**
```bash
npm install
npm run dev
# → open http://localhost:1420
```

**Full desktop app**
```bash
npm run tauri dev
```

**Production build**
```bash
npm run tauri build
```

---

## Roadmap

| Phase | Description | Status |
|---|---|---|
| 1 | App skeleton — sidebar, HUD bar, 3 screens, dark theme | ✅ Done |
| 2 | SQLite database + Tauri commands, Add Entry wired up | ⬜ Next |
| 3 | ETF and Cash asset types | ⬜ |
| 4 | BTC in sats + live CoinGecko price feed | ⬜ |
| 5 | Net worth aggregation, donut + line charts | ⬜ |
| 6 | Config screens for custom asset types, import/export | ⬜ |

---

## Current issues / WIP

- **Add Entry is a stub** — the form submits but only fires an alert. Needs Phase 2 (SQLite + Tauri commands) to persist data.
- **HUD bar shows `—` everywhere** — net worth and BTC price are placeholders until Phases 4–5.
- **Charts are placeholders** — Dashboard shows empty chart panels until data exists.
- **WSL native build blocked** — WSL system has `libwebkit2gtk-4.0` but Tauri v2 requires `4.1`. Run `npm run dev` for browser preview, or build natively from Windows with a full Rust + Node install there.
- **No data persistence** — all state is in-memory; nothing survives a page reload yet.
