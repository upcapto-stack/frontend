/**
 * Client-Safe Auth Hook Wrapper
 * Ensures useAuth is only called on client-side
 * Prevents SSG/SSR evaluation errors
 */
import { type AuthState } from './useAuth';
/**
 * Client-safe wrapper for useAuth
 * Only executes on client side, returns default values on server
 */
export declare function useAuthClient(): AuthState;
export type { AuthState } from './useAuth';
