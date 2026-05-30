# leib-finance — CLAUDE.md

## Stack
- **Frontend**: React 18 + TypeScript + Vite (port 1420)
- **Styling**: Tailwind CSS v3 with custom `hud-*` color tokens, JetBrains Mono font
- **State**: Zustand (`src/store/app.ts`, `src/store/entries.ts`)
- **Desktop**: Tauri v2 (`src-tauri/`)
- **DB**: SQLite via rusqlite (`src-tauri/src/db.rs`)
- **Charts**: Recharts (Phase 5, not yet wired)

## Dev (frontend only — no Tauri native needed)
```
npm install
npm run dev   # opens http://localhost:1420
```

## Dev (full Tauri app — requires system webkit2gtk-4.1 or run from Windows)
```
npm run tauri dev
```

## Build (Windows cross-compile)
Requires Rust target `x86_64-pc-windows-msvc` and MSVC toolchain or cross.

## Screen routing
`useAppStore().setScreen(id)` — ids: `dashboard`, `add-entry`, `data`, `settings`

## Entries store
`useEntriesStore` — holds `Entry[]`. Loaded from Tauri `get_entries` on app mount (`App.tsx` useEffect).
`latestByAsset(entries)` in `store/entries.ts` returns `Record<asset, Entry>` for latest known value per type.

## Tauri commands (Rust)
| Command | Args | Returns |
|---|---|---|
| `add_entry` | date, asset, amount | Entry |
| `get_entries` | — | Entry[] |
| `clear_entries` | — | void |
| `nuke_database` | — | void (exits app + deletes DB file) |

## Phase status
| Phase | Status |
|---|---|
| 1 — Skeleton | ✅ Done |
| 2 — SQLite + Tauri commands + Data screen + DB management | ✅ Done |
| 3 — ETF + Cash entry types | ⬜ |
| 4 — BTC / sats + live price | ⬜ |
| 5 — Net worth aggregation + charts | ⬜ |
| 6 — Config screens, asset type mgmt | ⬜ |
