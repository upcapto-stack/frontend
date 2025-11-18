// Fallback data for development when API is not available

export const fallbackPlatformMetrics = {
  totalRevenue: 0,
  totalUsers: 0,
  activeTenants: 0,
  systemUptime: 99.9,
  apiCalls: 0,
  storageUsed: 0,
  securityIncidents: 0,
  performanceScore: 95
}

export const fallbackSystemAlerts = [
  {
    id: 'fallback-1',
    type: 'info' as const,
    title: 'API Connection',
    message: 'Using fallback data - API not connected',
    timestamp: new Date().toISOString(),
    resolved: false
  }
]

export const fallbackRecentActivities = [
  {
    id: 'fallback-1',
    type: 'system' as const,
    action: 'System initialized',
    user: 'System',
    timestamp: new Date().toISOString(),
    status: 'success' as const,
    details: 'Admin MFE started with fallback data'
  }
]

export const fallbackTenants = {
  data: [
    {
      id: 'demo-1',
      name: 'Demo Corporation',
      domain: 'demo.etelios.com',
      status: 'active' as const,
      plan: 'enterprise' as const,
      users: 150,
      createdAt: '2024-01-15',
      lastActive: '2024-12-19',
      revenue: 25000,
      primaryColor: '#3B82F6',
      secondaryColor: '#1E40AF',
      email: 'admin@demo.com',
      phone: '+1-555-0123',
      address: '123 Demo Street',
      city: 'Demo City',
      country: 'Demo Country',
      storageUsed: 45.2,
      storageLimit: 100,
      apiCalls: 125000,
      modules: ['hrms', 'crm', 'financial', 'inventory']
    },
    {
      id: 'demo-2',
      name: 'Sample Inc',
      domain: 'sample.etelios.com',
      status: 'active' as const,
      plan: 'premium' as const,
      users: 75,
      createdAt: '2024-03-20',
      lastActive: '2024-12-19',
      revenue: 12500,
      primaryColor: '#10B981',
      secondaryColor: '#059669',
      email: 'contact@sample.com',
      phone: '+1-555-0456',
      address: '456 Sample Ave',
      city: 'Sample City',
      country: 'Sample Country',
      storageUsed: 22.1,
      storageLimit: 50,
      apiCalls: 85000,
      modules: ['hrms', 'crm']
    }
  ],
  total: 2,
  page: 1,
  limit: 10
}
