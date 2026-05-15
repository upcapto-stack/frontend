export interface Tenant {
  _id: string
  name: string
  slug: string
  status: 'active' | 'suspended' | 'trial' | 'churned'
  plan_type: 'starter' | 'professional' | 'enterprise'
  plan_expires_at: string | null
  owner_email: string
  user_count: number
  max_users: number
  last_active_at: string | null
  createdAt: string
  // Backend `/api/tenants` ships these names today; the typed-contract fields
  // above remain for newer responses. Consumers should read with ?? fallbacks
  // so either shape works without `as any` casts.
  id?: string
  tenantId?: string
  plan?: string
  users?: number
  lastActive?: string
  contact_email?: string
  domain?: string
  revenue?: number
}

export interface TenantDetail extends Tenant {
  suspended_at: string | null
  suspended_reason: string | null
  deleted_at: string | null
  updatedAt: string
}

export interface TenantEvent {
  _id: string
  tenant_id: string
  event_type: string
  severity: 'info' | 'warning' | 'error' | 'critical'
  actor_id: string | null
  actor_role: string | null
  metadata: Record<string, unknown> | null
  ip_address: string | null
  createdAt: string
}

export interface Pagination {
  page: number
  per_page: number
  total: number
  total_pages: number
}

export interface TenantListResponse {
  data: Tenant[]
  pagination: Pagination
  summary: {
    total: number
    active: number
    suspended: number
    trial: number
  }
}

export interface BillingRecord {
  _id: string
  tenant_id: string
  gateway: 'stripe' | 'razorpay' | 'manual'
  gateway_payment_id: string
  amount: number
  currency: string
  status: 'paid' | 'pending' | 'failed' | 'refunded' | 'overdue'
  plan_type: string
  billing_period_start: string | null
  billing_period_end: string | null
  invoice_url: string | null
  failure_reason: string | null
  paid_at: string | null
  createdAt: string
}

export interface BillingOverview {
  mrr: number
  arr: number
  total_revenue_all_time: number
  active_subscriptions: number
  overdue_count: number
  overdue_amount: number
  churn_rate_30d: number
  new_subscriptions_30d: number
  currency: string
}

export interface TenantBillingSummary {
  mrr: number
  overdue_count: number
  overdue_amount: number
  total_invoices: number
}

// Matches the spread response from /admin/v1/tenants/:id/billing —
// `{ success, tenantId, summary, invoices, total, page, limit }`.
export interface TenantBillingResponse {
  success: boolean
  tenantId?: string
  summary: TenantBillingSummary
  invoices: BillingRecord[]
  total: number
  page?: number
  limit?: number
}

export interface HealthOverview {
  status: 'healthy' | 'degraded' | 'critical'
  error_rate_1h: number
  error_rate_24h: number
  avg_latency_ms: number
  p95_latency_ms: number
  active_tenants_24h: number
  total_requests_24h: number
  queues: Record<string, { waiting: number; active: number; failed: number }>
}

export interface HealthError {
  _id: string
  tenant_id: string
  tenant_name: string
  route: string
  method: string
  count_5xx: number
  hour_bucket: string
}

export interface SecuritySession {
  sessionId: string
  userId: string
  tenantId: string
  role: string
  ip: string
  createdAt: string
}

export interface AuditLogEntry {
  _id: string
  tenant_id: string
  tenant_name: string
  event_type: string
  severity: 'info' | 'warning' | 'error' | 'critical'
  actor_id: string | null
  actor_role: string | null
  ip_address: string | null
  metadata: Record<string, unknown> | null
  createdAt: string
}

export interface SecurityAlert {
  _id: string
  tenant_id: string
  tenant_name: string
  alert_type: string
  severity: 'warning' | 'error' | 'critical'
  description: string
  ip_address: string | null
  createdAt: string
  resolved: boolean
}

export interface Integration {
  _id: string
  tenant_id: string
  tenant_name: string
  integration_type: string
  status: 'connected' | 'disconnected' | 'error' | 'pending'
  last_sync_at: string | null
  last_error_at: string | null
  last_error_message: string | null
  sync_count_today: number
  error_count_today: number
}

export interface IntegrationListResponse {
  data: Integration[]
  summary: {
    total_connections: number
    connected: number
    error: number
    disconnected: number
  }
}

export interface OverviewResponse {
  tenants: { total: number; active: number; suspended: number; trial: number }
  billing: { mrr: number; overdue_count: number; overdue_amount: number }
  health: { status: string; error_rate_1h: number; p95_latency_ms: number }
  security: { active_sessions: number; failed_logins_1h: number; open_alerts: number }
  integrations: { total_connections: number; error_count: number }
  recent_events: Array<{
    tenant_name: string
    event_type: string
    severity: string
    createdAt: string
  }>
}

export interface ApiError {
  error: {
    code: string
    message: string
    field: string | null
  }
}

export interface AnalyticsDataPoint {
  date: string
  value: number
}

export interface TopTenant {
  tenant_id: string
  tenant_name: string
  mrr: number
  user_count: number
  request_count_24h: number
  status: string
}

export interface AnalyticsResponse {
  range: string
  revenue_trend: AnalyticsDataPoint[]
  tenant_growth: Array<{
    date: string
    new_tenants: number
    churned_tenants: number
    total_active: number
  }>
  api_health_trend: Array<{
    date: string
    total_requests: number
    error_rate: number
    avg_latency_ms: number
  }>
  top_tenants_by_revenue: TopTenant[]
  top_tenants_by_activity: TopTenant[]
  summary: {
    total_revenue_in_range: number
    net_tenant_growth: number
    avg_error_rate: number
    peak_requests_day: string
  }
}

export interface PlatformSettings {
  general: {
    platformName: string
    supportEmail: string
    timezone: string
  }
  features: {
    maintenanceMode: boolean
    allowRegistration: boolean
    emailNotifications: boolean
  }
  integrations: {
    smtpHost: string
    smtpPort: number
  }
  branding: {
    primaryColor: string
    logoUrl: string
  }
}

export interface TenantBranding {
  tenant_id: string
  primary_color: string
  logo_url: string | null
  company_display_name: string | null
  updatedAt: string
}

export interface TenantBrandingUpdate {
  primary_color?: string
  logo_url?: string | null
  company_display_name?: string | null
}

export interface CloudinarySignature {
  signature: string
  timestamp: number
  cloud_name: string
  api_key: string
  folder: string
}

export interface CreateTenantPayload {
  name: string
  slug?: string
  owner_email: string
  plan_type: 'starter' | 'professional' | 'enterprise'
  max_users?: number
}

export interface CreateTenantResponse {
  data: TenantDetail
  adminUser?: { email: string; temporaryPassword: string }
  superAdminUser?: { email: string; temporaryPassword: string }
}
