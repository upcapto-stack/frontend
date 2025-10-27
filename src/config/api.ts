// Backend API Configuration
export const API_CONFIG = {
  // Base URLs for different environments
  development: {
    baseURL: 'http://localhost:3001',
    hrmsAPI: 'http://localhost:3001/api/hrms',
    crmAPI: 'http://localhost:3001/api/crm',
    inventoryAPI: 'http://localhost:3001/api/inventory',
    financeAPI: 'http://localhost:3001/api/finance',
  },
  production: {
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://your-backend-api.azurewebsites.net',
    hrmsAPI: process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://your-backend-api.azurewebsites.net/api/hrms',
    crmAPI: process.env.NEXT_PUBLIC_CRM_API_URL || 'https://your-backend-api.azurewebsites.net/api/crm',
    inventoryAPI: process.env.NEXT_PUBLIC_INVENTORY_API_URL || 'https://your-backend-api.azurewebsites.net/api/inventory',
    financeAPI: process.env.NEXT_PUBLIC_FINANCE_API_URL || 'https://your-backend-api.azurewebsites.net/api/finance',
  }
};

// Get current environment
export const getCurrentEnvironment = () => {
  return process.env.NODE_ENV === 'production' ? 'production' : 'development';
};

// Get API configuration for current environment
export const getAPIConfig = () => {
  const env = getCurrentEnvironment();
  return API_CONFIG[env];
};

// API endpoints
export const API_ENDPOINTS = {
  // Authentication
  login: '/auth/login',
  logout: '/auth/logout',
  refreshToken: '/auth/refresh',
  register: '/auth/register',
  
  // HRMS APIs
  employees: '/hrms/employees',
  departments: '/hrms/departments',
  attendance: '/hrms/attendance',
  payroll: '/hrms/payroll',
  leave: '/hrms/leave',
  
  // CRM APIs
  customers: '/crm/customers',
  leads: '/crm/leads',
  opportunities: '/crm/opportunities',
  contacts: '/crm/contacts',
  
  // Inventory APIs
  products: '/inventory/products',
  stock: '/inventory/stock',
  suppliers: '/inventory/suppliers',
  warehouses: '/inventory/warehouses',
  
  // Finance APIs
  accounts: '/finance/accounts',
  transactions: '/finance/transactions',
  invoices: '/finance/invoices',
  reports: '/finance/reports',
};

// HTTP client configuration
export const HTTP_CONFIG = {
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  retries: 3,
  retryDelay: 1000,
};
