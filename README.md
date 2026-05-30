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
| Database | SQLite via rusqlite |
| Charts | Recharts *(Phase 5)* |
| BTC price | CoinGecko free API *(Phase 4)* |

---

## Getting started

**Prerequisites**
- Node.js ≥ 18
- Rust + Cargo (for the native desktop build)
- On Linux/WSL: `libwebkit2gtk-4.1-dev` and related GTK libs

**Frontend only (browser preview — no persistence)**
```bash
npm install
npm run dev
# → open http://localhost:1420
```

**Full desktop app (with SQLite persistence)**
```bash
npm run tauri dev
```

**Production build**
```bash
npm run tauri build
```

---

## Database

The SQLite database is stored at:

| Platform | Path |
|---|---|
| Windows | `%LOCALAPPDATA%\leib-finance\finance.db` |
| Linux | `~/.local/share/leib-finance/finance.db` |
| macOS | `~/Library/Application Support/leib-finance/finance.db` |

**Inspect the database manually**
```bash
sqlite3 ~/.local/share/leib-finance/finance.db

# Inside sqlite3:
.tables
SELECT * FROM entries ORDER BY date DESC;
.quit
```

**Wipe all data (keep file)**
Use the **Clear data** button in the top HUD bar, or:
```bash
sqlite3 ~/.local/share/leib-finance/finance.db "DELETE FROM entries;"
```

**Delete database from disk + quit app**
Use the **Delete DB** button in the top HUD bar (requires two clicks — confirm prompt appears).
To do it manually:
```bash
# Make sure the app is not running, then:
rm ~/.local/share/leib-finance/finance.db
# Windows (PowerShell):
Remove-Item "$env:LOCALAPPDATA\leib-finance\finance.db"
```

---

## Roadmap

| Phase | Description | Status |
|---|---|---|
| 1 | App skeleton — sidebar, HUD bar, screens, dark theme | ✅ Done |
| 2 | SQLite database + Tauri commands, Data screen, DB management | ✅ Done |
| 3 | ETF and Cash asset types | ⬜ |
| 4 | BTC in sats + live CoinGecko price feed | ⬜ |
| 5 | Net worth aggregation, donut + line charts | ⬜ |
| 6 | Config screens for custom asset types, import/export | ⬜ |

---

## Current issues / WIP

- **HUD net worth is partial** — ETF + Cash summed; BTC excluded until Phase 4 adds price conversion.
- **BTC HUD shows `—`** — live price feed is Phase 4.
- **Charts are placeholders** — Dashboard shows empty chart panels until Phase 5.
- **WSL native build blocked** — WSL system has `libwebkit2gtk-4.0` but Tauri v2 requires `4.1`. Run `npm run dev` for browser preview (no persistence), or build from Windows with a full Rust + Node install.
- **Browser dev mode has no persistence** — `invoke()` calls are mocked; data lives only in memory until you run the full Tauri app.
