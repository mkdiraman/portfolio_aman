import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export const ACCENT_PRESETS = [
  { label: "Blue Ink",    value: "#415fc8" },
  { label: "Indigo",      value: "#4f46e5" },
  { label: "Cyan",        value: "#0891b2" },
  { label: "Emerald",     value: "#059669" },
  { label: "Burnt Orange", value: "#ea580c" },
];

const DEFAULT_ACCENT = "#415fc8";

export const applyAccent = (hex) =>
  document.documentElement.style.setProperty("--accent", hex);

// Apply stored accent before first render
applyAccent(localStorage.getItem("accent") || DEFAULT_ACCENT);

const useThemeStore = create(
  immer((set) => ({
    accent: localStorage.getItem("accent") || DEFAULT_ACCENT,
    setAccent: (hex) => {
      applyAccent(hex);
      localStorage.setItem("accent", hex);
      set((state) => {
        state.accent = hex;
      });
    },
  })),
);

export default useThemeStore;
