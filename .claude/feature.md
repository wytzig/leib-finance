# leib-finance — Project Skeleton Plan

## Vision
A desktop finance tracker styled like a game HUD / resource counter. You enter financial data on specific dates (ETFs, cash, BTC in sats, etc.) and the app builds an ever-clearer picture of net worth and portfolio composition over time. Expandable via config screens, like a tycoon game's management UI.

## Existing Code
None — greenfield.

---

## Tech Stack Decision

| Concern | Choice | Reason |
|---|---|---|
| Framework | **Tauri v2** (Rust backend + web frontend) | Native desktop binary; WSL → Windows portable via cross-compile; tiny bundle; fast |
| Frontend | **React + TypeScript + Vite** | Component model suits "screens"; Vite hot-reload for dev |
| Styling | **Tailwind CSS + shadcn/ui** | Sleek dark UI out of the box; HUD aesthetic possible with custom tokens |
| Local DB | **SQLite via `rusqlite`** | Date-keyed entries, time-series queries, zero server needed |
| BTC price | **CoinGecko free REST API** (no key needed) | Real-time EUR price per sat call |
| State | **Zustand** | Lightweight, no boilerplate |
| Charts | **Recharts** | Easy integration, good for net-worth-over-time line charts |

---

## Implementation Phases (execute one at a time)

### Phase 1 — Skeleton (current)
- [ ] `npm create tauri-app` scaffold with React + TS + Vite
- [ ] Tailwind + shadcn/ui dark theme wired in
- [ ] App shell: sidebar nav, main content area, top HUD bar (shows total net worth placeholder)
- [ ] Three placeholder screens: **Dashboard**, **Add Entry**, **Settings**
- [ ] No real data yet — static mock values

### Phase 2 — Data Model & Local Storage
- [ ] SQLite schema:
  - `entries(id, date, asset_type, amount, currency, metadata_json)`
  - `asset_types(slug, label, config_json)` — extensible
- [ ] Tauri commands: `add_entry`, `get_entries`, `get_latest_by_asset`
- [ ] "Add Entry" screen wired to DB: pick date, asset type, amount

### Phase 3 — ETF + Cash tracking
- [ ] ETF entry type: total pot value in EUR, sub-split (optional %)
- [ ] Cash entry type: amount in EUR
- [ ] Dashboard: shows latest known values per asset with last-updated date

### Phase 4 — BTC / Sats
- [ ] BTC entry type: amount in satoshis
- [ ] Tauri command fetches CoinGecko `simple/price?ids=bitcoin&vs_currencies=eur`
- [ ] Converts sats → EUR at fetch time; stores raw sats + EUR snapshot
- [ ] Dashboard HUD shows live BTC price (polled every 5 min)

### Phase 5 — Net Worth Aggregation & Charts
- [ ] "Best known" value per asset type (latest entry date)
- [ ] Sum → total net worth in EUR
- [ ] Donut chart: portfolio composition by asset type
- [ ] Line chart: net worth over time (one point per date you've entered data)

### Phase 6+ — Extensibility
- [ ] Config screen to add new asset types (label, currency, icon, formula)
- [ ] Import/export JSON
- [ ] Windows build pipeline (GitHub Actions cross-compile)

---

## File / Folder Structure (Phase 1 target)
```
leib-finance/
├── src-tauri/          # Rust backend
│   ├── src/main.rs
│   └── Cargo.toml
├── src/                # React frontend
│   ├── main.tsx
│   ├── App.tsx
│   ├── components/
│   │   ├── Sidebar.tsx
│   │   ├── HudBar.tsx
│   │   └── ui/         # shadcn components
│   └── screens/
│       ├── Dashboard.tsx
│       ├── AddEntry.tsx
│       └── Settings.tsx
├── package.json
├── vite.config.ts
└── tailwind.config.ts
```

---

## Tests (Phase 1)
- No unit tests in Phase 1 (skeleton only, no logic)
- Phase 2 will add: Rust unit test for each Tauri command (pure input→output with in-memory SQLite)

---

## Prerequisites (must be installed)
- `rustup` + stable toolchain
- `node` ≥ 18
- Tauri CLI: `cargo install tauri-cli`
- On WSL: `libwebkit2gtk-4.1-dev`, `build-essential`, `curl`, `wget`, `libssl-dev`, `libgtk-3-dev`, `libayatana-appindicator3-dev`, `librsvg2-dev`
