// Shared mock data for compliance policies
export const mockPolicies = [
  {
    id: 'CP-001',
    name: 'POSH Policy',
    type: 'POSH',
    department: 'All',
    status: 'ACTIVE',
    effectiveDate: '2024-01-01',
    complianceLevel: 'CRITICAL',
    priority: 'HIGH',
    description: 'Prevention of Sexual Harassment at Workplace Policy',
    lastUpdated: '2024-01-15',
    assignedEmployees: 1250,
    compliantEmployees: 1188,
    complianceRate: 95.0,
    content: '<p>This policy outlines the prevention of sexual harassment at the workplace...</p>'
  },
  {
    id: 'CP-002',
    name: 'NDA Policy',
    type: 'NDA',
    department: 'All',
    status: 'ACTIVE',
    effectiveDate: '2024-01-01',
    complianceLevel: 'HIGH',
    priority: 'HIGH',
    description: 'Non-Disclosure Agreement Policy',
    lastUpdated: '2024-01-10',
    assignedEmployees: 1250,
    compliantEmployees: 1160,
    complianceRate: 92.8,
    content: '<p>This policy outlines the non-disclosure agreement requirements...</p>'
  }
]

