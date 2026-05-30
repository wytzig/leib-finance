import { Settings2 } from "lucide-react";

export function Settings() {
  return (
    <div className="p-6 max-w-md">
      <h1 className="text-slate-100 font-semibold tracking-wide mb-1">Settings</h1>
      <p className="text-hud-muted text-xs mb-6">App configuration and asset type management.</p>

      <div className="flex flex-col items-center justify-center gap-3 text-hud-muted py-16 border border-dashed border-hud-border rounded-lg">
        <Settings2 size={24} className="opacity-30" />
        <span className="text-xs tracking-widest uppercase">Phase 6 — Coming soon</span>
        <span className="text-[10px] opacity-50">Custom asset types, import/export, and more</span>
      </div>
    </div>
  );
}
