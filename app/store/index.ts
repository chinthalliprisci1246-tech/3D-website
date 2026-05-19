import { create } from "zustand";

interface MacbookStore {
  color: string;
  setColor: (color: string) => void;
  size: number;
  setSize: (size: number) => void;
}

const useMacbookStore = create<MacbookStore>((set) => ({
  color: "black",
  setColor: (color) => set({ color }),
  size: 16,
  setSize: (size) => set({ size }),
}));

export default useMacbookStore;