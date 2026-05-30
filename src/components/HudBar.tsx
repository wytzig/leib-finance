import { TrendingUp, Wifi, Trash2, Bomb } from "lucide-react";
import { useState } from "react";
import { invoke } from "../tauri";
import { useEntriesStore, latestByAsset } from "../store/entries";

export function HudBar() {
  const entries = useEntriesStore((s) => s.entries);
  const clear = useEntriesStore((s) => s.clear);
  const latest = latestByAsset(entries);

  const hasEurAssets = !!(latest["ETF"] || latest["Cash"]);
  const etf = latest["ETF"]?.amount ?? 0;
  const cash = latest["Cash"]?.amount ?? 0;
  const netWorth = etf + cash; // BTC EUR value added in Phase 4

  const [confirming, setConfirming] = useState<"clear" | "nuke" | null>(null);

  async function handleClear() {
    if (confirming !== "clear") { setConfirming("clear"); return; }
    await invoke("clear_entries");
    clear();
    setConfirming(null);
  }

  async function handleNuke() {
    if (confirming !== "nuke") { setConfirming("nuke"); return; }
    await invoke("nuke_database");
    // app will exit; if in browser mock, just clear
    clear();
    setConfirming(null);
  }

  function cancelConfirm() { setConfirming(null); }

  return (
    <header className="flex items-center justify-between px-6 h-12 border-b border-hud-border bg-hud-panel shrink-0">
      <div className="flex items-center gap-3">
        <span className="text-hud-accent font-bold tracking-widest text-sm uppercase">
          leib-finance
        </span>
        <span className="text-hud-muted text-xs">v{__APP_VERSION__}</span>
      </div>

      <div className="flex items-center gap-6">
        <Stat
          label="NET WORTH"
          value={hasEurAssets ? `€${netWorth.toLocaleString("nl-NL", { minimumFractionDigits: 2 })}` : "—"}
          color="text-hud-green"
        />
        <Stat label="BTC" value="—" color="text-hud-amber" />
        <div className="flex items-center gap-1 text-hud-muted text-xs">
          <Wifi size={10} />
          <span>LIVE</span>
        </div>
        <TrendingUp size={14} className="text-hud-accent" />

        <div className="h-4 w-px bg-hud-border" />

        {/* Danger zone */}
        {confirming ? (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-red-400">
              {confirming === "nuke" ? "Delete DB + quit?" : "Wipe all data?"}
            </span>
            <button
              onClick={confirming === "nuke" ? handleNuke : handleClear}
              className="px-2 py-0.5 rounded bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30 transition-all"
            >
              Confirm
            </button>
            <button
              onClick={cancelConfirm}
              className="px-2 py-0.5 rounded border border-hud-border text-hud-muted hover:text-slate-200 transition-all"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <DangerBtn icon={<Trash2 size={11} />} label="Clear data" onClick={handleClear} />
            <DangerBtn icon={<Bomb size={11} />} label="Delete DB" onClick={handleNuke} red />
          </div>
        )}
      </div>
    </header>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-hud-muted text-[10px] tracking-widest">{label}</span>
      <span className={`${color} text-sm font-semibold tabular-nums`}>{value}</span>
    </div>
  );
}

function DangerBtn({
  icon, label, onClick, red = false,
}: { icon: React.ReactNode; label: string; onClick: () => void; red?: boolean }) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`flex items-center gap-1 px-2 py-1 rounded border text-[10px] tracking-wide transition-all ${
        red
          ? "border-red-500/30 text-red-400/70 hover:bg-red-500/10 hover:text-red-400"
          : "border-hud-border text-hud-muted hover:bg-white/5 hover:text-slate-300"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
