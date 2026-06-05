import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "../constants";

export const useWindowStore = create(
  immer((set) => ({
    windows: WINDOW_CONFIG,
    nextZIndex: INITIAL_Z_INDEX + 1,

    openWindow: (windowKey, data = null) => set((state) => {
      const currentWindow = state.windows[windowKey];
      if (!currentWindow) return;

      // If already open, bring to front
      if (currentWindow.open) {
        state.windows[windowKey].zIndex = state.nextZIndex;
        state.nextZIndex += 1;
        return;
      }

      // Open window
      state.windows[windowKey].open = true;
      state.windows[windowKey].zIndex = state.nextZIndex;
      state.windows[windowKey].data = data;
      state.nextZIndex += 1;
    }),
    
    closeWindow: (windowKey) => set((state) => {
      const currentWindow = state.windows[windowKey];
      if (!currentWindow) return;

    }),
    focusWindow: (windowKey) => set((state) => {}),
    

    
  }))
);