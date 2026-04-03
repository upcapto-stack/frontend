/**
 * Role-Based Access Control (RBAC) System
 * Hierarchical permission system for Etelios ERP
 */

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
  permissions: Permission[];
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

// Base permissions for each role
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  'admin': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'hrms', resource: '*', actions: ['*'] },
    { module: 'crm', resource: '*', actions: ['*'] },
    { module: 'inventory', resource: '*', actions: ['*'] },
    { module: 'financial', resource: '*', actions: ['*'] },
    { module: 'sales', resource: '*', actions: ['*'] },
    { module: 'admin', resource: 'users', actions: ['create', 'read', 'update', 'delete'] },
    { module: 'admin', resource: 'roles', actions: ['create', 'read', 'update', 'delete'] },
    { module: 'admin', resource: 'permissions', actions: ['read', 'update'] },
    { module: 'analytics', resource: '*', actions: ['read'] },
    { module: 'reports', resource: '*', actions: ['read', 'export'] },
    { module: 'settings', resource: '*', actions: ['read', 'update'] },
  ],
  'super-admin': [
    { module: 'dashboard', resource: '*', actions: ['*'] },
    { module: 'hrms', resource: '*', actions: ['*'] },
    { module: 'crm', resource: '*', actions: ['*'] },
    { module: 'inventory', resource: '*', actions: ['*'] },
    { module: 'financial', resource: '*', actions: ['*'] },
    { module: 'sales', resource: '*', actions: ['*'] },
    { module: 'admin', resource: '*', actions: ['*'] },
    { module: 'tenant', resource: '*', actions: ['*'] },
    { module: 'communication', resource: '*', actions: ['*'] },
    { module: 'analytics', resource: '*', actions: ['*'] },
    { module: 'reports', resource: '*', actions: ['*'] },
    { module: 'settings', resource: '*', actions: ['*'] },
  ],
  'tenant-admin': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'hrms', resource: '*', actions: ['*'] },
    { module: 'crm', resource: '*', actions: ['*'] },
    { module: 'inventory', resource: '*', actions: ['*'] },
    { module: 'financial', resource: '*', actions: ['*'] },
    { module: 'sales', resource: '*', actions: ['*'] },
    { module: 'admin', resource: 'users', actions: ['create', 'read', 'update', 'delete'] },
    { module: 'admin', resource: 'roles', actions: ['create', 'read', 'update', 'delete'] },
    { module: 'admin', resource: 'permissions', actions: ['read', 'update'] },
    { module: 'analytics', resource: '*', actions: ['read'] },
    { module: 'reports', resource: '*', actions: ['read', 'export'] },
    { module: 'settings', resource: '*', actions: ['read', 'update'] },
  ],
  'hr-head': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'hrms', resource: '*', actions: ['*'] },
    { module: 'financial', resource: 'payroll', actions: ['read', 'update', 'approve'] },
    { module: 'financial', resource: 'expenses', actions: ['read', 'approve'] },
    { module: 'analytics', resource: 'hr', actions: ['read'] },
    { module: 'reports', resource: 'hr', actions: ['read', 'export'] },
  ],
  'finance-head': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'financial', resource: '*', actions: ['*'] },
    { module: 'hrms', resource: 'payroll', actions: ['read', 'update'] },
    { module: 'analytics', resource: 'financial', actions: ['read'] },
    { module: 'reports', resource: 'financial', actions: ['read', 'export'] },
  ],
  'sales-head': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'sales', resource: '*', actions: ['*'] },
    { module: 'crm', resource: '*', actions: ['*'] },
    { module: 'inventory', resource: 'products', actions: ['read'] },
    { module: 'analytics', resource: 'sales', actions: ['read'] },
    { module: 'reports', resource: 'sales', actions: ['read', 'export'] },
  ],
  'inventory-head': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'inventory', resource: '*', actions: ['*'] },
    { module: 'sales', resource: 'pos', actions: ['read'] },
    { module: 'analytics', resource: 'inventory', actions: ['read'] },
    { module: 'reports', resource: 'inventory', actions: ['read', 'export'] },
  ],
  'manager': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'hrms', resource: 'employees', actions: ['read'] },
    { module: 'hrms', resource: 'attendance', actions: ['read', 'approve'] },
    { module: 'hrms', resource: 'leaves', actions: ['read', 'approve'] },
    { module: 'hrms', resource: 'performance', actions: ['read', 'update'] },
    { module: 'analytics', resource: 'team', actions: ['read'] },
    { module: 'reports', resource: 'team', actions: ['read', 'export'] },
  ],
  'hr-manager': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'hrms', resource: '*', actions: ['*'] },
    { module: 'financial', resource: 'payroll', actions: ['read'] },
    { module: 'analytics', resource: 'hr', actions: ['read'] },
    { module: 'reports', resource: 'hr', actions: ['read', 'export'] },
  ],
  'finance-manager': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'financial', resource: '*', actions: ['*'] },
    { module: 'hrms', resource: 'payroll', actions: ['read'] },
    { module: 'analytics', resource: 'financial', actions: ['read'] },
    { module: 'reports', resource: 'financial', actions: ['read', 'export'] },
  ],
  'sales-manager': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'sales', resource: '*', actions: ['*'] },
    { module: 'crm', resource: '*', actions: ['*'] },
    { module: 'inventory', resource: 'products', actions: ['read'] },
    { module: 'analytics', resource: 'sales', actions: ['read'] },
    { module: 'reports', resource: 'sales', actions: ['read', 'export'] },
  ],
  'store-manager': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'sales', resource: 'pos', actions: ['*'] },
    { module: 'inventory', resource: '*', actions: ['*'] },
    { module: 'crm', resource: 'customers', actions: ['read', 'update'] },
    { module: 'analytics', resource: 'store', actions: ['read'] },
    { module: 'reports', resource: 'store', actions: ['read', 'export'] },
  ],
  'hr-staff': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'hrms', resource: 'employees', actions: ['create', 'read', 'update'] },
    { module: 'hrms', resource: 'attendance', actions: ['read', 'update'] },
    { module: 'hrms', resource: 'leaves', actions: ['read', 'update'] },
    { module: 'hrms', resource: 'recruitment', actions: ['create', 'read', 'update'] },
    { module: 'reports', resource: 'hr', actions: ['read'] },
  ],
  'finance-staff': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'financial', resource: 'expenses', actions: ['create', 'read', 'update'] },
    { module: 'financial', resource: 'invoices', actions: ['create', 'read', 'update'] },
    { module: 'financial', resource: 'payments', actions: ['create', 'read', 'update'] },
    { module: 'reports', resource: 'financial', actions: ['read'] },
  ],
  'sales-staff': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'sales', resource: 'pos', actions: ['*'] },
    { module: 'sales', resource: 'orders', actions: ['create', 'read', 'update'] },
    { module: 'crm', resource: 'customers', actions: ['create', 'read', 'update'] },
    { module: 'inventory', resource: 'products', actions: ['read'] },
    { module: 'reports', resource: 'sales', actions: ['read'] },
  ],
  'store-staff': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'sales', resource: 'pos', actions: ['*'] },
    { module: 'inventory', resource: 'stock', actions: ['read', 'update'] },
    { module: 'crm', resource: 'customers', actions: ['read'] },
    { module: 'reports', resource: 'store', actions: ['read'] },
  ],
  'employee': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'hrms', resource: 'profile', actions: ['read', 'update'] },
    { module: 'hrms', resource: 'attendance', actions: ['read', 'create'] },
    { module: 'hrms', resource: 'leaves', actions: ['read', 'create'] },
    { module: 'hrms', resource: 'payslips', actions: ['read'] },
    { module: 'hrms', resource: 'performance', actions: ['read'] },
    { module: 'hrms', resource: 'training', actions: ['read'] },
  ],
  'customer': [
    { module: 'dashboard', resource: '*', actions: ['read'] },
    { module: 'crm', resource: 'profile', actions: ['read', 'update'] },
    { module: 'crm', resource: 'orders', actions: ['read'] },
    { module: 'crm', resource: 'loyalty', actions: ['read'] },
  ],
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
    // Check base role permissions
    const rolePermissions = ROLE_PERMISSIONS[user.role] || [];
    if (this.checkPermission(rolePermissions, module, resource, action)) {
      return true;
    }

    // Check custom permissions
    if (user.customPermissions) {
      const customPermissions = user.customPermissions.map(cp => ({
        module: cp.module,
        resource: cp.resource,
        actions: cp.actions,
      }));
      if (this.checkPermission(customPermissions, module, resource, action)) {
        return true;
      }
    }

    return false;
  }

  /**
   * Check if user can access a specific route
   */
  static canAccessRoute(user: User, route: string): boolean {
    const routeConfig = this.getRouteConfig(route);
    if (!routeConfig) return false;

    return this.hasPermission(
      user,
      routeConfig.module,
      routeConfig.resource,
      routeConfig.action
    );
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

  private static getRouteConfig(route: string): { module: Module; resource: string; action: Action } | null {
    // This would be expanded with actual route configurations
    const routeMap: Record<string, { module: Module; resource: string; action: Action }> = {
      '/admin/super-admin': { module: 'admin', resource: '*', action: 'read' },
      '/tenant-admin': { module: 'admin', resource: 'tenant', action: 'read' },
      '/dashboard/hr-head': { module: 'hrms', resource: '*', action: 'read' },
      '/employee-dashboard': { module: 'hrms', resource: 'profile', action: 'read' },
      // Add more routes as needed
    };

    return routeMap[route] || null;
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
