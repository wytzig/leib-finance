# leib-finance — Project Plan

## Vision
A desktop finance tracker styled like a game HUD / resource counter. You enter financial data on specific dates (ETFs, cash, BTC in sats, etc.) and the app builds an ever-clearer picture of net worth and portfolio composition over time. Expandable via config screens, like a tycoon game's management UI.

## Existing Code (Phase 1 ✅)
- `src/store/app.ts` — Zustand store, current screen only
- `src/screens/AddEntry.tsx` — form with date/asset-type/amount; `handleSubmit` is a stub (`alert`)
- `src/screens/Dashboard.tsx` — static mock cards, no data
- `src-tauri/src/lib.rs` — bare Tauri builder, no commands registered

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

---

## Phase 2 — SQLite + Tauri Commands (CURRENT)

### Goal
Replace the `alert` stub in `AddEntry.tsx` with real persistence. Show saved entries on the Dashboard. No price data yet (Phase 4).

### What this phase touches
| File | Change |
|---|---|
| `src-tauri/Cargo.toml` | add `rusqlite`, `tauri-plugin-sql` or raw rusqlite |
| `src-tauri/src/lib.rs` | add DB init, register commands |
| `src-tauri/src/db.rs` | new: schema + CRUD helpers |
| `src-tauri/src/commands.rs` | new: `add_entry`, `get_entries` Tauri commands |
| `src/store/entries.ts` | new: Zustand store for entries list |
| `src/screens/AddEntry.tsx` | replace `alert` stub with `invoke("add_entry", ...)` |
| `src/screens/Dashboard.tsx` | load + display real entries |

### DB schema (SQLite)
```sql
CREATE TABLE IF NOT EXISTS entries (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  date      TEXT NOT NULL,          -- ISO 8601 "YYYY-MM-DD"
  asset     TEXT NOT NULL,          -- "ETF" | "BTC" | "Cash"
  amount    REAL NOT NULL,          -- EUR for ETF/Cash, sats for BTC
  created   TEXT NOT NULL           -- ISO 8601 datetime
);
```

### Tauri commands
- `add_entry(date, asset, amount) -> Entry` — INSERT, return new row
- `get_entries() -> Vec<Entry>` — SELECT all, ORDER BY date DESC
- `clear_entries()` — DELETE all rows, keep DB file (soft wipe)
- `nuke_database()` — close connection, delete DB file from disk entirely

### Frontend data flow
1. `AddEntry` form submit → `invoke("add_entry", ...)` → on success refresh store
2. `useEntriesStore` holds `Entry[]`, fetched on app mount
3. `Dashboard` reads store → renders latest known value per asset type
4. `HudBar` gets two danger buttons: **Clear data** (clear_entries) and **Delete DB** (nuke_database + quit)
5. New **Data** screen (4th nav item) — raw table view of all entries, sortable by date

### Approach reasoning
- Raw `rusqlite` (no ORM, no tauri-plugin-sql) — simplest, no extra JS bridge overhead, schema is trivial
- DB file stored in `app_data_dir()` (Tauri's platform-appropriate path) — survives app restarts
- `get_entries` returns all rows; filtering "latest per asset" is done in the frontend store (cheap at this data scale)

### Tests (Rust unit)
- `test_add_and_get_entries` — in-memory SQLite (`:memory:`), insert 2 rows, assert count and values
- Pure input→output, no Tauri runtime needed (`#[cfg(test)]` block in `db.rs`)

---

## Prerequisites (must be installed)
- `rustup` + stable toolchain
- `node` ≥ 18
- Tauri CLI: `cargo install tauri-cli`
- On WSL: `libwebkit2gtk-4.1-dev`, `build-essential`, `curl`, `wget`, `libssl-dev`, `libgtk-3-dev`, `libayatana-appindicator3-dev`, `librsvg2-dev`
