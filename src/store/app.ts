import { create } from "zustand";

export type Screen = "dashboard" | "add-entry" | "data" | "settings";

interface AppState {
  screen: Screen;
  setScreen: (s: Screen) => void;
}

export const useAppStore = create<AppState>((set) => ({
  screen: "dashboard",
  setScreen: (screen) => set({ screen }),
}));
