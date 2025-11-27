import {create} from "zustand/react";

interface MapStore {
    screenshotTrigger: number,
    triggerScreenshot: () => void
}

export const useMapStore = create<MapStore>((set) => ({
    screenshotTrigger: 0,
    triggerScreenshot: () => set((state) => ({
        screenshotTrigger: state.screenshotTrigger + 1
    })),
}));