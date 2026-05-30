import { TrendingUp, Wifi } from "lucide-react";

export function HudBar() {
  return (
    <header className="flex items-center justify-between px-6 h-12 border-b border-hud-border bg-hud-panel shrink-0">
      <div className="flex items-center gap-3">
        <span className="text-hud-accent font-bold tracking-widest text-sm uppercase">
          leib-finance
        </span>
        <span className="text-hud-muted text-xs">v0.1</span>
      </div>

      <div className="flex items-center gap-6">
        <Stat label="NET WORTH" value="—" color="text-hud-green" />
        <Stat label="BTC" value="—" color="text-hud-amber" />
        <div className="flex items-center gap-1 text-hud-muted text-xs">
          <Wifi size={10} />
          <span>LIVE</span>
        </div>
        <TrendingUp size={14} className="text-hud-accent" />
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
