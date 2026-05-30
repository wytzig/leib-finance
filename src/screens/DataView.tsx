import { useEntriesStore } from "../store/entries";
import { Database } from "lucide-react";

export function DataView() {
  const entries = useEntriesStore((s) => s.entries);

  return (
    <div className="p-6 flex flex-col gap-4 h-full overflow-hidden">
      <div>
        <h1 className="text-slate-100 font-semibold tracking-wide">Raw Data</h1>
        <p className="text-hud-muted text-xs mt-1">
          All recorded entries, newest first. ({entries.length} total)
        </p>
      </div>

      {entries.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 text-hud-muted border border-dashed border-hud-border rounded-lg flex-1">
          <Database size={24} className="opacity-30" />
          <span className="text-xs tracking-widest uppercase">No entries yet</span>
        </div>
      ) : (
        <div className="overflow-auto flex-1 rounded-lg border border-hud-border">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-hud-border bg-hud-panel text-hud-muted tracking-widest uppercase sticky top-0">
                <Th>ID</Th>
                <Th>Date</Th>
                <Th>Asset</Th>
                <Th align="right">Amount</Th>
                <Th>Created</Th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.id} className="border-b border-hud-border/50 hover:bg-white/[0.02] transition-colors">
                  <Td className="text-hud-muted">{e.id}</Td>
                  <Td>{e.date}</Td>
                  <Td>
                    <span className={assetColor(e.asset)}>{e.asset}</span>
                  </Td>
                  <Td align="right" className="tabular-nums text-slate-200">
                    {e.asset === "BTC"
                      ? `${e.amount.toLocaleString()} sats`
                      : `€${e.amount.toLocaleString("nl-NL", { minimumFractionDigits: 2 })}`}
                  </Td>
                  <Td className="text-hud-muted">{e.created.slice(0, 19).replace("T", " ")}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function assetColor(asset: string) {
  if (asset === "BTC") return "text-hud-amber";
  if (asset === "ETF") return "text-hud-accent";
  return "text-hud-green";
}

function Th({ children, align }: { children: React.ReactNode; align?: "right" }) {
  return (
    <th className={`px-4 py-2 text-left font-medium ${align === "right" ? "text-right" : ""}`}>
      {children}
    </th>
  );
}

function Td({ children, align, className = "" }: { children: React.ReactNode; align?: "right"; className?: string }) {
  return (
    <td className={`px-4 py-2 ${align === "right" ? "text-right" : ""} ${className}`}>
      {children}
    </td>
  );
}
