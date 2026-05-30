import { BarChart2, Bitcoin, Landmark, Wallet } from "lucide-react";

const MOCK_ASSETS = [
  { label: "ETF Portfolio", value: "—", sub: "last updated: never", icon: BarChart2, color: "text-hud-accent" },
  { label: "BTC Holdings", value: "—", sub: "0 sats", icon: Bitcoin, color: "text-hud-amber" },
  { label: "Cash", value: "—", sub: "last updated: never", icon: Wallet, color: "text-hud-green" },
];

export function Dashboard() {
  return (
    <div className="flex flex-col gap-6 p-6 overflow-y-auto h-full">
      <SectionHeader title="Portfolio Overview" sub="No data yet — add your first entry to get started." />

      <div className="grid grid-cols-3 gap-4">
        {MOCK_ASSETS.map((a) => (
          <AssetCard key={a.label} {...a} />
        ))}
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
      <span className="text-[10px] opacity-50">Available after first entry</span>
    </div>
  );
}

function SectionHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <h1 className="text-slate-100 font-semibold tracking-wide">{title}</h1>
      <p className="text-hud-muted text-xs mt-1">{sub}</p>
    </div>
  );
}
