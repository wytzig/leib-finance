import { HudBar } from "./components/HudBar";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./screens/Dashboard";
import { AddEntry } from "./screens/AddEntry";
import { Settings } from "./screens/Settings";
import { useAppStore } from "./store/app";

const SCREENS = {
  dashboard: <Dashboard />,
  "add-entry": <AddEntry />,
  settings: <Settings />,
};

export default function App() {
  const screen = useAppStore((s) => s.screen);

  return (
    <div className="flex flex-col h-screen w-screen bg-hud-bg select-none">
      <HudBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-hidden">{SCREENS[screen]}</main>
      </div>
    </div>
  );
}
