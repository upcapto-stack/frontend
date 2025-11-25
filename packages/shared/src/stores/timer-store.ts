import { create } from 'zustand'

export interface ActiveTimerState {
  taskId: string
  taskTitle: string
  startedAt: string // ISO string
}

interface TimerStore {
  activeTimer?: ActiveTimerState
  setActiveTimer: (timer: ActiveTimerState) => void
  clearTimer: () => void
}

/**
 * Global timer store for managing active timer state across the application
 * This allows the timer widget to persist across page navigation
 */
export const useTimerStore = create<TimerStore>((set) => ({
  activeTimer: undefined,
  setActiveTimer: (activeTimer) => set({ activeTimer }),
  clearTimer: () => set({ activeTimer: undefined }),
}))

