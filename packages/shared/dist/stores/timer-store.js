import { create } from 'zustand';
/**
 * Global timer store for managing active timer state across the application
 * This allows the timer widget to persist across page navigation
 */
export const useTimerStore = create((set) => ({
    activeTimer: undefined,
    setActiveTimer: (activeTimer) => set({ activeTimer }),
    clearTimer: () => set({ activeTimer: undefined }),
}));
