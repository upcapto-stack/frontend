import type {
  TenantListResponse, TenantDetail, TenantEvent, BillingOverview,
  BillingRecord, HealthOverview, HealthError, SecuritySession,
  AuditLogEntry, SecurityAlert, IntegrationListResponse, Integration,
  OverviewResponse, Pagination, AnalyticsResponse, PlatformSettings,
  TenantBranding, TenantBrandingUpdate, CloudinarySignature,
  CreateTenantPayload, CreateTenantResponse
} from './super-admin.types'

const BASE = '/api/super-admin'

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: { code: 'UNKNOWN', message: 'Request failed', field: null } }))
    throw err
  }
  return res.json()
}

function buildQuery(params: Record<string, string | number | undefined>): string {
  const q = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
    .join('&')
  return q ? `?${q}` : ''
}

// Overview
export const getOverview = () =>
  apiFetch<OverviewResponse>('/overview')

// Tenants
export const getTenants = (params: {
  page?: number; per_page?: number; status?: string
  plan_type?: string; search?: string; sort_by?: string; sort_order?: string
} = {}) =>
  apiFetch<TenantListResponse>(`/tenants${buildQuery(params)}`)

export const getTenant = (id: string) =>
  apiFetch<{ data: TenantDetail }>(`/tenants/${id}`)

export const updateTenant = (id: string, body: Partial<Pick<TenantDetail, 'name' | 'plan_type' | 'max_users'>>) =>
  apiFetch<{ data: TenantDetail }>(`/tenants/${id}`, { method: 'PATCH', body: JSON.stringify(body) })

export const createTenant = (body: CreateTenantPayload) =>
  apiFetch<CreateTenantResponse>('/tenants', { method: 'POST', body: JSON.stringify(body) })

export const suspendTenant = (id: string, reason: string) =>
  apiFetch<{ data: TenantDetail }>(`/tenants/${id}/suspend`, { method: 'POST', body: JSON.stringify({ reason }) })

export const activateTenant = (id: string) =>
  apiFetch<{ data: TenantDetail }>(`/tenants/${id}/activate`, { method: 'POST' })

export const deleteTenant = (id: string) =>
  apiFetch<{ success: boolean }>(`/tenants/${id}`, { method: 'DELETE' })

export const getTenantUsers = (id: string, params: { page?: number; per_page?: number } = {}) =>
  apiFetch<{ data: unknown[]; pagination: Pagination }>(`/tenants/${id}/users${buildQuery(params)}`)

export const getTenantEvents = (id: string, params: { page?: number; per_page?: number; event_type?: string } = {}) =>
  apiFetch<{ data: TenantEvent[]; pagination: Pagination }>(`/tenants/${id}/events${buildQuery(params)}`)

// Billing
export const getBillingOverview = () =>
  apiFetch<BillingOverview>('/billing/overview')

export const getBillingTransactions = (params: {
  page?: number; per_page?: number; status?: string; tenant_id?: string
} = {}) =>
  apiFetch<{ data: BillingRecord[]; pagination: Pagination }>(`/billing/transactions${buildQuery(params)}`)

export const getTenantBilling = (tenantId: string) =>
  apiFetch<{ data: BillingRecord[]; pagination: Pagination }>(`/billing/${tenantId}`)

// Health
export const getHealth = () =>
  apiFetch<HealthOverview>('/health')

export const getHealthErrors = (params: { page?: number; per_page?: number; tenant_id?: string } = {}) =>
  apiFetch<{ data: HealthError[]; pagination: Pagination }>(`/health/errors${buildQuery(params)}`)

export const getHealthQueues = () =>
  apiFetch<{ queues: Record<string, { waiting: number; active: number; failed: number }> }>('/health/queues')

export const getHealthTenants = () =>
  apiFetch<{ data: Array<{ tenant_id: string; tenant_name: string; error_rate: number; p95_latency_ms: number; status: string }> }>('/health/tenants')

// Security
export const getAuditLog = (params: {
  page?: number; per_page?: number; tenant_id?: string
  event_type?: string; severity?: string; from?: string; to?: string; ip_address?: string
} = {}) =>
  apiFetch<{ data: AuditLogEntry[]; pagination: Pagination }>(`/security/audit-log${buildQuery(params)}`)

export const getSecurityAlerts = () =>
  apiFetch<{ data: SecurityAlert[] }>('/security/alerts')

export const getSessions = () =>
  apiFetch<{ data: SecuritySession[] }>('/security/sessions')

export const revokeSession = (sessionId: string) =>
  apiFetch<{ success: boolean }>(`/security/sessions/${sessionId}/revoke`, { method: 'POST' })

export const lockTenantSessions = (tenantId: string) =>
  apiFetch<{ success: boolean }>(`/security/tenants/${tenantId}/lock`, { method: 'POST' })

// Integrations
export const getIntegrations = (params: { status?: string; integration_type?: string } = {}) =>
  apiFetch<IntegrationListResponse>(`/integrations${buildQuery(params)}`)

export const getIntegrationErrors = () =>
  apiFetch<{ data: Integration[] }>('/integrations/errors')

export const getTenantIntegrations = (tenantId: string) =>
  apiFetch<{ data: Integration[] }>(`/integrations/${tenantId}`)

export const updateIntegrationStatus = (id: string, status: Integration['status']) =>
  apiFetch<{ data: Integration }>(`/integrations/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) })

// Analytics
export const getAnalytics = (range: '7d' | '30d' | '90d' | '1y' = '30d') =>
  apiFetch<AnalyticsResponse>(`/analytics?range=${range}`)

// Settings
export const getPlatformSettings = () =>
  apiFetch<PlatformSettings>('/settings')

export const updatePlatformSettings = (settings: Partial<PlatformSettings>) =>
  apiFetch<PlatformSettings>('/settings', {
    method: 'PATCH',
    body: JSON.stringify(settings),
  })

// Tenant Branding
export const getTenantBranding = (tenantId: string) =>
  apiFetch<TenantBranding>(`/tenants/${tenantId}/branding`)

export const updateTenantBranding = (tenantId: string, update: TenantBrandingUpdate) =>
  apiFetch<TenantBranding>(`/tenants/${tenantId}/branding`, {
    method: 'PATCH',
    body: JSON.stringify(update),
  })

export const getCloudinarySignature = (tenantId: string) =>
  apiFetch<CloudinarySignature>(`/tenants/${tenantId}/branding/upload-signature`)
