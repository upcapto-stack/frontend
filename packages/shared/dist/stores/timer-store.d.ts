export interface ActiveTimerState {
    taskId: string;
    taskTitle: string;
    startedAt: string;
}
interface TimerStore {
    activeTimer?: ActiveTimerState;
    setActiveTimer: (timer: ActiveTimerState) => void;
    clearTimer: () => void;
}
/**
 * Global timer store for managing active timer state across the application
 * This allows the timer widget to persist across page navigation
 */
export declare const useTimerStore: import("zustand").UseBoundStore<import("zustand").StoreApi<TimerStore>>;
export {};
