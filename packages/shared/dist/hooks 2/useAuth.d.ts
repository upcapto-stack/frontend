import { User } from 'lucide-react';
interface User {
    email: string;
    role: string;
    tenant: string;
    loginTime: string;
}
interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
}
export declare function useAuth(): AuthState;
export {};
