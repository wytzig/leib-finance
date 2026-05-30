import { LayoutDashboard, PlusCircle, Settings, Database } from "lucide-react";
import { useAppStore, type Screen } from "../store/app";

const NAV: { id: Screen; label: string; icon: React.ElementType }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "add-entry", label: "Add Entry", icon: PlusCircle },
  { id: "data", label: "Data", icon: Database },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const { screen, setScreen } = useAppStore();

  return (
    <nav className="w-48 shrink-0 border-r border-hud-border bg-hud-panel flex flex-col py-4 gap-1">
      {NAV.map(({ id, label, icon: Icon }) => {
        const active = screen === id;
        return (
          <button
            key={id}
            onClick={() => setScreen(id)}
            className={`
              flex items-center gap-3 px-4 py-2.5 mx-2 rounded text-sm transition-all
              ${active
                ? "bg-hud-accent/10 text-hud-accent border border-hud-accent/30"
                : "text-hud-muted hover:text-slate-200 hover:bg-white/5 border border-transparent"
              }
            `}
          >
            <Icon size={15} />
            <span className="tracking-wide">{label}</span>
            {active && <span className="ml-auto w-1 h-1 rounded-full bg-hud-accent" />}
          </button>
        );
      })}
    </nav>
  );
}
