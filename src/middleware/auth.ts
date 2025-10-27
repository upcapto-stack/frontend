import { NextRequest, NextResponse } from 'next/server';

// Role-based access control middleware
export function authMiddleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Define protected routes and their required roles
  const protectedRoutes = {
    '/super-admin': ['super-admin'],
    '/company-admin': ['super-admin', 'company-admin'],
    '/manager': ['super-admin', 'company-admin', 'manager'],
    '/employee': ['super-admin', 'company-admin', 'manager', 'employee'],
    '/customer': ['customer'],
  };

  // Check if the current path requires authentication
  const requiresAuth = Object.keys(protectedRoutes).some(route => 
    pathname.startsWith(route)
  );

  if (!requiresAuth) {
    return NextResponse.next();
  }

  // Get user role from token or session
  const token = request.cookies.get('auth-token')?.value;
  const userRole = getUserRoleFromToken(token);

  if (!userRole) {
    // Redirect to login if not authenticated
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Check if user has permission to access the route
  const requiredRoles = protectedRoutes[pathname.split('/')[1] as keyof typeof protectedRoutes];
  
  if (!requiredRoles || !requiredRoles.includes(userRole)) {
    // Redirect to unauthorized page
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  return NextResponse.next();
}

function getUserRoleFromToken(token: string | undefined): string | null {
  if (!token) return null;
  
  try {
    // In a real application, you would verify the JWT token here
    // For now, we'll simulate role extraction
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.role || null;
  } catch {
    return null;
  }
}

// Route protection configuration
export const routeConfig = {
  public: ['/login', '/register', '/forgot-password', '/reset-password'],
  protected: {
    '/super-admin': {
      roles: ['super-admin'],
      redirect: '/login'
    },
    '/company-admin': {
      roles: ['super-admin', 'company-admin'],
      redirect: '/login'
    },
    '/manager': {
      roles: ['super-admin', 'company-admin', 'manager'],
      redirect: '/login'
    },
    '/employee': {
      roles: ['super-admin', 'company-admin', 'manager', 'employee'],
      redirect: '/login'
    },
    '/customer': {
      roles: ['customer'],
      redirect: '/login'
    }
  }
};

// Permission-based access control
export const permissions = {
  'super-admin': [
    'platform.manage',
    'companies.manage',
    'users.manage',
    'system.monitor',
    'settings.manage',
    'analytics.view',
    'reports.generate'
  ],
  'company-admin': [
    'company.manage',
    'employees.manage',
    'sales.manage',
    'inventory.manage',
    'financial.manage',
    'analytics.view',
    'reports.generate'
  ],
  'manager': [
    'team.manage',
    'store.manage',
    'sales.manage',
    'performance.view',
    'reports.view'
  ],
  'employee': [
    'profile.manage',
    'attendance.view',
    'payroll.view',
    'tasks.manage'
  ],
  'customer': [
    'orders.manage',
    'profile.manage',
    'support.access'
  ]
};

// Check if user has specific permission
export function hasPermission(userRole: string, permission: string): boolean {
  const userPermissions = permissions[userRole as keyof typeof permissions] || [];
  return userPermissions.includes(permission);
}

// Check if user can access specific route
export function canAccessRoute(userRole: string, route: string): boolean {
  const routeConfig = protectedRoutes[route as keyof typeof protectedRoutes];
  return routeConfig ? routeConfig.includes(userRole) : false;
}
