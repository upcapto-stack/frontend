/**
 * Shell RBAC types & services. Permission checks use effective codes on user (JWT / API), not static role matrices.
 */

import {
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
  moduleResourceActionPermissionAliases,
} from '@etelios/shared'
import { canAccessRouteForUser } from '../utils/routeAccess'

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tenantId?: string;
  employeeId?: string;
  employee_id?: string;
  department?: string;
  managerId?: string;
  companyId?: string;
  companyName?: string;
  storeName?: string;
  /** Effective codes (string[]) and/or structured rows from backend */
  permissions: Permission[] | string[];
  customPermissions?: CustomPermission[];
  approvalLimits?: ApprovalLimit[];
}

export type UserRole = 
  | 'super-admin'      // Level 7 - God Mode
  | 'admin'            // Legacy / dev alias (treated like tenant-admin for routing)
  | 'tenant-admin'     // Level 6 - Company Admin
  | 'hr-head'          // Level 5 - HR Department Head
  | 'finance-head'     // Level 5 - Finance Department Head
  | 'sales-head'       // Level 5 - Sales Department Head
  | 'inventory-head'   // Level 5 - Inventory Department Head
  | 'manager'          // Level 4 - Department Manager
  | 'hr-manager'       // Level 4 - HR Manager
  | 'finance-manager'  // Level 4 - Finance Manager
  | 'sales-manager'    // Level 4 - Sales Manager
  | 'store-manager'    // Level 4 - Store Manager
  | 'hr-staff'         // Level 3 - HR Staff
  | 'finance-staff'    // Level 3 - Finance Staff
  | 'sales-staff'      // Level 3 - Sales Staff
  | 'store-staff'      // Level 3 - Store Staff
  | 'employee'         // Level 2 - Regular Employee
  | 'customer';        // Level 1 - Customer

export interface Permission {
  module: Module;
  resource: string;
  actions: Action[];
  conditions?: PermissionCondition[];
}

export interface CustomPermission {
  id: string;
  userId: string;
  module: Module;
  resource: string;
  actions: Action[];
  grantedBy: string;
  grantedAt: string;
  expiresAt?: string;
}

export interface ApprovalLimit {
  type: 'leave' | 'expense' | 'purchase_order' | 'budget';
  maxAmount?: number;
  maxDays?: number;
  currency?: string;
}

export interface PermissionCondition {
  field: string;
  operator: 'equals' | 'not_equals' | 'in' | 'not_in' | 'greater_than' | 'less_than';
  value: any;
}

export type Module = 
  | 'dashboard'
  | 'hrms'
  | 'crm'
  | 'inventory'
  | 'financial'
  | 'sales'
  | 'admin'
  | 'tenant'
  | 'communication'
  | 'analytics'
  | 'reports'
  | 'settings'
  | '*';

export type Action = 
  | 'create'
  | 'read'
  | 'update'
  | 'delete'
  | 'approve'
  | 'export'
  | 'import'
  | 'manage'
  | 'view_audit'
  | 'delegate'
  | '*';

// Role hierarchy levels
export const ROLE_LEVELS: Record<UserRole, number> = {
  'super-admin': 7,
  'admin': 6,
  'tenant-admin': 6,
  'hr-head': 5,
  'finance-head': 5,
  'sales-head': 5,
  'inventory-head': 5,
  'manager': 4,
  'hr-manager': 4,
  'finance-manager': 4,
  'sales-manager': 4,
  'store-manager': 4,
  'hr-staff': 3,
  'finance-staff': 3,
  'sales-staff': 3,
  'store-staff': 3,
  'employee': 2,
  'customer': 1,
};

// Default approval limits for each role
export const DEFAULT_APPROVAL_LIMITS: Record<UserRole, ApprovalLimit[]> = {
  'super-admin': [
    { type: 'leave', maxDays: 999 },
    { type: 'expense', maxAmount: 999999999, currency: 'INR' },
    { type: 'purchase_order', maxAmount: 999999999, currency: 'INR' },
    { type: 'budget', maxAmount: 999999999, currency: 'INR' },
  ],
  'tenant-admin': [
    { type: 'leave', maxDays: 30 },
    { type: 'expense', maxAmount: 100000, currency: 'INR' },
    { type: 'purchase_order', maxAmount: 500000, currency: 'INR' },
    { type: 'budget', maxAmount: 1000000, currency: 'INR' },
  ],
  'admin': [
    { type: 'leave', maxDays: 30 },
    { type: 'expense', maxAmount: 100000, currency: 'INR' },
    { type: 'purchase_order', maxAmount: 500000, currency: 'INR' },
    { type: 'budget', maxAmount: 1000000, currency: 'INR' },
  ],
  'hr-head': [
    { type: 'leave', maxDays: 15 },
    { type: 'expense', maxAmount: 50000, currency: 'INR' },
  ],
  'finance-head': [
    { type: 'expense', maxAmount: 100000, currency: 'INR' },
    { type: 'purchase_order', maxAmount: 200000, currency: 'INR' },
    { type: 'budget', maxAmount: 500000, currency: 'INR' },
  ],
  'sales-head': [
    { type: 'expense', maxAmount: 75000, currency: 'INR' },
    { type: 'purchase_order', maxAmount: 100000, currency: 'INR' },
  ],
  'inventory-head': [
    { type: 'expense', maxAmount: 50000, currency: 'INR' },
    { type: 'purchase_order', maxAmount: 150000, currency: 'INR' },
  ],
  'manager': [
    { type: 'leave', maxDays: 10 },
    { type: 'expense', maxAmount: 25000, currency: 'INR' },
  ],
  'hr-manager': [
    { type: 'leave', maxDays: 7 },
    { type: 'expense', maxAmount: 20000, currency: 'INR' },
  ],
  'finance-manager': [
    { type: 'expense', maxAmount: 50000, currency: 'INR' },
    { type: 'purchase_order', maxAmount: 75000, currency: 'INR' },
  ],
  'sales-manager': [
    { type: 'expense', maxAmount: 30000, currency: 'INR' },
  ],
  'store-manager': [
    { type: 'expense', maxAmount: 15000, currency: 'INR' },
    { type: 'purchase_order', maxAmount: 50000, currency: 'INR' },
  ],
  'hr-staff': [],
  'finance-staff': [],
  'sales-staff': [],
  'store-staff': [],
  'employee': [],
  'customer': [],
};

export class RBACService {
  /**
   * Check if user has permission for specific action
   */
  static hasPermission(
    user: User,
    module: Module,
    resource: string,
    action: Action
  ): boolean {
    const strings = coalesceEffectivePermissionStrings({ permissions: user.permissions as unknown })
    const synth = { permissions: strings }
    if (hasWildcard(effectivePermissionSet(synth))) {
      return true
    }
    if (strings.length > 0) {
      if (
        hasAnyPermission(
          synth,
          moduleResourceActionPermissionAliases(String(module), resource, String(action))
        )
      ) {
        return true
      }
    }

    if (user.customPermissions?.length) {
      const customPermissions = user.customPermissions.map((cp) => ({
        module: cp.module,
        resource: cp.resource,
        actions: cp.actions,
      }))
      if (this.checkPermission(customPermissions as Permission[], module, resource, action)) {
        return true
      }
    }

    const raw = user.permissions
    if (Array.isArray(raw) && raw.length > 0 && typeof raw[0] === 'object') {
      return this.checkPermission(raw as Permission[], module, resource, action)
    }

    return false
  }

  /**
   * Check if user can access a specific route
   */
  static canAccessRoute(user: User, route: string): boolean {
    return canAccessRouteForUser(
      { role: user.role, permissions: user.permissions as unknown },
      route
    )
  }

  /**
   * Get user's dashboard based on role
   * Super-admin and Admin have separate dashboards
   * All other employees use unified /dashboard with dynamic widgets
   */
  static getUserDashboard(user: User): string {
    // Super-admin → Admin MFE (separate dashboard)
    if (user.role === 'super-admin') {
      const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
      if (adminMfeUrl) {
        return `${adminMfeUrl}/super-admin`
      }
      // Fallback if admin MFE not configured
      return '/dashboard'
    }

    // Admin/Tenant-admin → Separate tenant-admin dashboard
    if (user.role === 'tenant-admin' || user.role === 'admin') {
      return '/tenant-admin'
    }

    // All other employees (hr-head, finance-head, manager, employee, etc.)
    // → Unified /dashboard with dynamic widgets based on permissions
    return '/dashboard'
  }

  /**
   * Get navigation menu based on user role and permissions
   */
  static getNavigationMenu(user: User): NavigationItem[] {
    const baseMenu = this.getBaseNavigationMenu(user.role);
    
    // Filter menu items based on permissions
    return this.filterMenuByPermissions(baseMenu, user);
  }

  /**
   * Check if user can approve specific type and amount
   */
  static canApprove(
    user: User,
    type: ApprovalLimit['type'],
    amount?: number,
    days?: number
  ): boolean {
    const limits = user.approvalLimits || DEFAULT_APPROVAL_LIMITS[user.role] || [];
    const limit = limits.find(l => l.type === type);
    
    if (!limit) return false;

    if (type === 'leave' && days !== undefined) {
      return limit.maxDays ? days <= limit.maxDays : false;
    }

    if (amount !== undefined && limit.maxAmount) {
      return amount <= limit.maxAmount;
    }

    return true;
  }

  /**
   * Get all users that this user can manage
   */
  static getManageableUsers(user: User, allUsers: User[]): User[] {
    const userLevel = ROLE_LEVELS[user.role];
    
    return allUsers.filter(u => {
      const targetLevel = ROLE_LEVELS[u.role];
      
      // Can manage users at lower levels
      if (targetLevel < userLevel) return true;
      
      // Can manage users in same department if manager
      if (targetLevel === userLevel && u.managerId === user.id) return true;
      
      // Can manage direct reports
      if (u.managerId === user.id) return true;
      
      return false;
    });
  }

  private static checkPermission(
    permissions: Permission[],
    module: Module,
    resource: string,
    action: Action
  ): boolean {
    return permissions.some(permission => {
      // Check module match
      if (permission.module !== module && permission.module !== '*') return false;
      
      // Check resource match
      if (permission.resource !== resource && permission.resource !== '*') return false;
      
      // Check action match
      if (!permission.actions.includes(action) && !permission.actions.includes('*')) return false;
      
      return true;
    });
  }

  private static getBaseNavigationMenu(role: UserRole): NavigationItem[] {
    // This would return the base navigation structure for each role
    // Implementation would be based on the detailed requirements
    return [];
  }

  private static filterMenuByPermissions(menu: NavigationItem[], user: User): NavigationItem[] {
    return menu.filter(item => {
      if (item.permission) {
        return this.hasPermission(user, item.permission.module, item.permission.resource, item.permission.action);
      }
      return true;
    });
  }
}

export interface NavigationItem {
  label: string;
  path: string;
  icon?: string;
  children?: NavigationItem[];
  permission?: {
    module: Module;
    resource: string;
    action: Action;
  };
}

export default RBACService;
