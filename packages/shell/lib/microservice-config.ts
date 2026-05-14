/**
 * Microservice Configuration
 * Central configuration for all microservice names and default URLs
 * 
 * IMPORTANT: These are display names and default values only.
 * Actual URLs come from environment variables at runtime.
 */

export interface MicroserviceConfig {
  name: string
  displayName: string
  defaultPort: number
  envVarName: string
  description: string
}

/**
 * Microservice configurations
 * These define the service names, display names, and default ports
 */
export const MICROSERVICE_CONFIG: Record<string, MicroserviceConfig> = {
  shell: {
    name: 'shell',
    displayName: 'Shell Frontend',
    defaultPort: 3000,
    envVarName: 'NEXT_PUBLIC_SHELL_URL',
    description: 'Main shell application (host)'
  },
  crm: {
    name: 'crm',
    displayName: 'CRM Microservice',
    defaultPort: 5001,
    envVarName: 'NEXT_PUBLIC_CRM_URL',
    description: 'Customer Relationship Management'
  },
  hrms: {
    name: 'hrms',
    displayName: 'HRMS Microservice',
    defaultPort: 5002,
    envVarName: 'NEXT_PUBLIC_HRMS_URL',
    description: 'Human Resource Management System'
  },
  inventory: {
    name: 'inventory',
    displayName: 'Inventory Microservice',
    defaultPort: 5003,
    envVarName: 'NEXT_PUBLIC_INVENTORY_URL',
    description: 'Inventory and Warehouse Management'
  },
  financial: {
    name: 'financial',
    displayName: 'Financial Microservice',
    defaultPort: 5004,
    envVarName: 'NEXT_PUBLIC_FINANCIAL_URL',
    description: 'Financial Management and Accounting'
  },
  sales: {
    name: 'sales',
    displayName: 'Sales Microservice',
    defaultPort: 5005,
    envVarName: 'NEXT_PUBLIC_SALES_URL',
    description: 'Sales and Point of Sale (POS)'
  },
  admin: {
    name: 'admin',
    displayName: 'Admin Microservice',
    defaultPort: 5006,
    envVarName: 'NEXT_PUBLIC_ADMIN_URL',
    description: 'Administration and System Management'
  }
}

/**
 * Get microservice configuration by name
 */
export function getMicroserviceConfig(serviceName: string): MicroserviceConfig | undefined {
  return MICROSERVICE_CONFIG[serviceName.toLowerCase()]
}

/**
 * Get all microservice configurations
 */
export function getAllMicroserviceConfigs(): MicroserviceConfig[] {
  return Object.values(MICROSERVICE_CONFIG)
}

/**
 * Get microservice display name
 */
export function getMicroserviceDisplayName(serviceName: string): string {
  const config = getMicroserviceConfig(serviceName)
  return config?.displayName || serviceName
}

/**
 * Get microservice default port
 */
export function getMicroserviceDefaultPort(serviceName: string): number {
  const config = getMicroserviceConfig(serviceName)
  return config?.defaultPort || 3000
}

/**
 * Production URLs come from environment variables (NEXT_PUBLIC_SHELL_URL, etc.)
 * No hardcoded cloud URLs - set in deployment (e.g. AWS App Runner / ECS).
 */
export const EXPECTED_PRODUCTION_URLS = {
  shell: process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000',
  crm: process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:5001',
  hrms: process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:5002',
  inventory: process.env.NEXT_PUBLIC_INVENTORY_URL || 'http://localhost:5003',
  financial: process.env.NEXT_PUBLIC_FINANCIAL_URL || 'http://localhost:5004',
  sales: process.env.NEXT_PUBLIC_SALES_URL || 'http://localhost:5005',
  admin: process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:5006'
} as const

/**
 * Development URLs (localhost defaults)
 */
export const DEVELOPMENT_URLS = {
  shell: 'http://localhost:3000',
  crm: 'http://localhost:5001',
  hrms: 'http://localhost:5002',
  inventory: 'http://localhost:5003',
  financial: 'http://localhost:5004',
  sales: 'http://localhost:5005',
  admin: 'http://localhost:5006'
} as const

