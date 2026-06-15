import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "../constants";

const useWindowStore = create(
  immer((set) => ({
    windows: WINDOW_CONFIG,
    nextZIndex: INITIAL_Z_INDEX + 1,

    openWindow: (windowKey, data = null) =>
      set((state) => {
        const currentWindow = state.windows[windowKey];
        if (!currentWindow) return;

        // If already open, bring to front
        if (currentWindow.isOpen) {
          currentWindow.zIndex = state.nextZIndex;
          state.nextZIndex += 1;
          return;
        }

        // Open window
        currentWindow.isOpen = true;
        currentWindow.zIndex = state.nextZIndex;
        currentWindow.data = data;
        state.nextZIndex += 1;
      }),

    closeWindow: (windowKey) =>
      set((state) => {
        const currentWindow = state.windows[windowKey];
        if (!currentWindow) return;

        if (currentWindow.isOpen) {
          currentWindow.isOpen = false;
          currentWindow.zIndex = INITIAL_Z_INDEX;
          currentWindow.data = null;
        }
      }),
    focusWindow: (windowKey) =>
      set((state) => {
        const currentWindow = state.windows[windowKey];
        if (!currentWindow) return;

        if (currentWindow.isOpen && currentWindow.zIndex !== state.nextZIndex) {
          currentWindow.zIndex = state.nextZIndex++;
        }
      }),
  })),
);

export default useWindowStore;