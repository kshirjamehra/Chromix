import { create } from 'zustand'

type Color = {
    hex: string
    locked: boolean
}

interface PaletteState {
    currentPalette: Color[]
    setPalette: (colors: string[]) => void
    toggleLock: (index: number) => void
}

export const usePaletteStore = create<PaletteState>((set) => ({
    // specific dummy data to start
    currentPalette: [
        { hex: '#FF5733', locked: false },
        { hex: '#33FF57', locked: false },
        { hex: '#3357FF', locked: false },
        { hex: '#F333FF', locked: false },
        { hex: '#33FFF5', locked: false },
    ],
    setPalette: (colors) => set({
        currentPalette: colors.map(c => ({ hex: c, locked: false }))
    }),
    toggleLock: (index) => set((state) => {
        const newPalette = [...state.currentPalette]
        newPalette[index].locked = !newPalette[index].locked
        return { currentPalette: newPalette }
    }),
}))
