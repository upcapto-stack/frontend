'use client';

import { useApp } from '@/context/AppContext';
import { UserRole } from '@/context/AppContext';

export function useAuth() {
  const { state, dispatch } = useApp();

  const login = async (email: string, password: string, role: UserRole) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user = {
        id: '1',
        name: 'John Doe',
        email,
        role,
        companyId: role !== 'super-admin' ? 'company-1' : undefined,
        permissions: getPermissionsForRole(role),
      };

      dispatch({ type: 'SET_USER', payload: user });
      dispatch({ type: 'SET_LOADING', payload: false });
      
      return { success: true, user };
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Login failed' });
      dispatch({ type: 'SET_LOADING', payload: false });
      return { success: false, error: 'Login failed' };
    }
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const hasPermission = (permission: string) => {
    return state.user?.permissions.includes(permission) || false;
  };

  const hasRole = (role: UserRole) => {
    return state.user?.role === role;
  };

  const canAccess = (requiredRole: UserRole) => {
    if (!state.user) return false;
    
    const roleHierarchy: Record<UserRole, number> = {
      'super-admin': 5,
      'company-admin': 4,
      'manager': 3,
      'employee': 2,
      'customer': 1,
    };

    return roleHierarchy[state.user.role] >= roleHierarchy[requiredRole];
  };

  return {
    user: state.user,
    isAuthenticated: !!state.user,
    isLoading: state.isLoading,
    error: state.error,
    login,
    logout,
    hasPermission,
    hasRole,
    canAccess,
  };
}

function getPermissionsForRole(role: UserRole): string[] {
  const permissions: Record<UserRole, string[]> = {
    'super-admin': [
      'platform.manage',
      'companies.manage',
      'users.manage',
      'system.monitor',
      'settings.manage',
    ],
    'company-admin': [
      'company.manage',
      'employees.manage',
      'sales.manage',
      'inventory.manage',
      'financial.manage',
      'analytics.view',
    ],
    'manager': [
      'team.manage',
      'store.manage',
      'sales.manage',
      'performance.view',
    ],
    'employee': [
      'profile.manage',
      'attendance.view',
      'payroll.view',
      'tasks.manage',
    ],
    'customer': [
      'orders.manage',
      'profile.manage',
      'support.access',
    ],
  };

  return permissions[role] || [];
}
