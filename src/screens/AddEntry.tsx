import { useState } from "react";
import { PlusCircle, CheckCircle } from "lucide-react";
import { invoke } from "../tauri";
import { useEntriesStore, type Entry } from "../store/entries";

const ASSET_TYPES = ["ETF", "BTC", "Cash"] as const;
type AssetType = typeof ASSET_TYPES[number];

export function AddEntry() {
  const addEntry = useEntriesStore((s) => s.addEntry);
  const [assetType, setAssetType] = useState<AssetType>("ETF");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = parseFloat(amount);
    if (isNaN(parsed) || parsed < 0) { setError("Invalid amount"); return; }
    try {
      const entry = await invoke<Entry>("add_entry", {
        date,
        asset: assetType,
        amount: parsed,
      });
      if (entry) addEntry(entry);
      setAmount("");
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(String(err));
    }
  }

  return (
    <div className="p-6 max-w-md">
      <h1 className="text-slate-100 font-semibold tracking-wide mb-1">Add Entry</h1>
      <p className="text-hud-muted text-xs mb-6">Record a financial snapshot for a specific date.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Field label="DATE">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="ASSET TYPE">
          <div className="flex gap-2">
            {ASSET_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setAssetType(t)}
                className={`px-3 py-1.5 rounded text-xs border transition-all ${
                  assetType === t
                    ? "bg-hud-accent/10 border-hud-accent/40 text-hud-accent"
                    : "border-hud-border text-hud-muted hover:border-hud-accent/20"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Field>

        <Field label={assetType === "BTC" ? "AMOUNT (SATS)" : "AMOUNT (EUR)"}>
          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className={inputCls}
            required
          />
        </Field>

        {error && (
          <p className="text-red-400 text-xs bg-red-400/10 border border-red-400/20 rounded px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex items-center gap-2 justify-center mt-2 px-4 py-2.5 rounded bg-hud-accent/10 border border-hud-accent/40 text-hud-accent text-sm hover:bg-hud-accent/20 transition-all"
        >
          {saved ? <CheckCircle size={14} className="text-hud-green" /> : <PlusCircle size={14} />}
          {saved ? "Saved!" : "Save Entry"}
        </button>
      </form>
    </div>
  );
}

const inputCls =
  "w-full bg-hud-bg border border-hud-border rounded px-3 py-2 text-slate-200 text-sm focus:outline-none focus:border-hud-accent/50 transition-colors";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-hud-muted text-[10px] tracking-widest">{label}</span>
      {children}
    </div>
  );
}
