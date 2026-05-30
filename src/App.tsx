import { useEffect } from "react";
import { HudBar } from "./components/HudBar";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./screens/Dashboard";
import { AddEntry } from "./screens/AddEntry";
import { DataView } from "./screens/DataView";
import { Settings } from "./screens/Settings";
import { useAppStore } from "./store/app";
import { useEntriesStore } from "./store/entries";
import { invoke } from "./tauri";
import type { Entry } from "./store/entries";

const SCREENS: Record<string, () => React.ReactElement> = {
  dashboard: () => <Dashboard />,
  "add-entry": () => <AddEntry />,
  data: () => <DataView />,
  settings: () => <Settings />,
};

export default function App() {
  const screen = useAppStore((s) => s.screen);
  const setEntries = useEntriesStore((s) => s.setEntries);

  useEffect(() => {
    invoke<Entry[]>("get_entries").then(setEntries).catch(console.error);
  }, [setEntries]);

  return (
    <div className="flex flex-col h-screen w-screen bg-hud-bg select-none">
      <HudBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-hidden">{SCREENS[screen]()}</main>
      </div>
    </div>
  );
}
