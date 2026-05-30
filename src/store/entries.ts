import { create } from "zustand";

export interface Entry {
  id: number;
  date: string;
  asset: "ETF" | "BTC" | "Cash";
  amount: number;
  created: string;
}

interface EntriesState {
  entries: Entry[];
  setEntries: (entries: Entry[]) => void;
  addEntry: (entry: Entry) => void;
  clear: () => void;
}

export const useEntriesStore = create<EntriesState>((set) => ({
  entries: [],
  setEntries: (entries) => set({ entries }),
  addEntry: (entry) => set((s) => ({ entries: [entry, ...s.entries] })),
  clear: () => set({ entries: [] }),
}));

/** Returns the latest entry per asset type (by date then id). */
export function latestByAsset(entries: Entry[]): Record<string, Entry> {
  const result: Record<string, Entry> = {};
  for (const e of entries) {
    const existing = result[e.asset];
    if (!existing || e.date > existing.date || (e.date === existing.date && e.id > existing.id)) {
      result[e.asset] = e;
    }
  }
  return result;
}
