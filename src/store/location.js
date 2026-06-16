import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { locations } from "#constants";

const DEFAULT_LOCATION = locations.HOME;

const useLocationStore = create(
  immer((set) => ({
    activeLocation: DEFAULT_LOCATION,

    setActiveLocaion: (location = null) =>
      set((state) => (state.activeLocation = location)),
    resetActiveLocaion: () =>
      set((state) => (state.activeLocation = DEFAULT_LOCATION)),
  })),
);

export default useLocationStore;
