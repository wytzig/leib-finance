import { BarChart2, Bitcoin, Landmark, Wallet } from "lucide-react";
import { useEntriesStore, latestByAsset } from "../store/entries";

export function Dashboard() {
  const entries = useEntriesStore((s) => s.entries);
  const latest = latestByAsset(entries);

  const etf = latest["ETF"];
  const btc = latest["BTC"];
  const cash = latest["Cash"];

  return (
    <div className="flex flex-col gap-6 p-6 overflow-y-auto h-full">
      <div>
        <h1 className="text-slate-100 font-semibold tracking-wide">Portfolio Overview</h1>
        <p className="text-hud-muted text-xs mt-1">
          {entries.length === 0
            ? "No data yet — add your first entry to get started."
            : `${entries.length} entr${entries.length === 1 ? "y" : "ies"} recorded.`}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <AssetCard
          label="ETF Portfolio"
          value={etf ? `€${etf.amount.toLocaleString("nl-NL", { minimumFractionDigits: 2 })}` : "—"}
          sub={etf ? `last updated: ${etf.date}` : "no data yet"}
          icon={BarChart2}
          color="text-hud-accent"
        />
        <AssetCard
          label="BTC Holdings"
          value={btc ? `${btc.amount.toLocaleString()} sats` : "—"}
          sub={btc ? `last updated: ${btc.date}` : "no data yet"}
          icon={Bitcoin}
          color="text-hud-amber"
        />
        <AssetCard
          label="Cash"
          value={cash ? `€${cash.amount.toLocaleString("nl-NL", { minimumFractionDigits: 2 })}` : "—"}
          sub={cash ? `last updated: ${cash.date}` : "no data yet"}
          icon={Wallet}
          color="text-hud-green"
        />
      </div>

      <div className="flex gap-4 flex-1">
        <ChartPlaceholder label="Net Worth Over Time" icon={<Landmark size={20} />} />
        <ChartPlaceholder label="Portfolio Composition" icon={<BarChart2 size={20} />} />
      </div>
    </div>
  );
}

function AssetCard({
  label, value, sub, icon: Icon, color,
}: { label: string; value: string; sub: string; icon: React.ElementType; color: string }) {
  return (
    <div className="bg-hud-panel border border-hud-border rounded-lg p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-hud-muted text-xs tracking-widest uppercase">
        <Icon size={13} className={color} />
        {label}
      </div>
      <span className={`text-2xl font-bold tabular-nums ${color}`}>{value}</span>
      <span className="text-hud-muted text-xs">{sub}</span>
    </div>
  );
}

function ChartPlaceholder({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div className="flex-1 bg-hud-panel border border-hud-border rounded-lg flex flex-col items-center justify-center gap-3 text-hud-muted min-h-48">
      <div className="opacity-30">{icon}</div>
      <span className="text-xs tracking-widest uppercase">{label}</span>
      <span className="text-[10px] opacity-50">Available in Phase 5</span>
    </div>
  );
}
