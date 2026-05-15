/** Shell `/admin/companies` — normalized company row from `/api/admin/tenants`. */

export type ShellAdminCompanyStatus = 'active' | 'pending' | 'suspended'

export interface ShellAdminCompany {
  id: string
  name: string
  code: string
  admin: string
  adminEmail: string
  employees: number
  stores: number
  status: ShellAdminCompanyStatus
  industry: string
  subscriptionPlan: string
  createdAt: string
  address: {
    street: string
    city: string
    state: string
    country: string
  }
}

function pickStatus(raw: unknown): ShellAdminCompanyStatus {
  const s = typeof raw === 'string' ? raw.toLowerCase() : ''
  if (s === 'pending' || s === 'suspended') return s
  return 'active'
}

export function mapTenantRowToCompany(tenant: Record<string, unknown>): ShellAdminCompany {
  const contact = tenant.contact as Record<string, unknown> | undefined
  const usage = tenant.usage as Record<string, unknown> | undefined
  const id = String(tenant.id ?? tenant.tenantId ?? '')
  const name = String(tenant.name ?? '')
  const code = String(tenant.subdomain ?? tenant.code ?? '')
  const admin = String(contact?.primaryContact ?? tenant.adminName ?? '')
  const adminEmail = String(tenant.email ?? contact?.primaryEmail ?? '')
  const employees = typeof usage?.users === 'number' ? usage.users : 0
  const stores = typeof tenant.stores === 'number' ? tenant.stores : 0
  const industry = String(tenant.industry ?? '')
  const subscriptionPlan = String(tenant.plan ?? 'Basic')
  const createdAtRaw = tenant.createdAt
  const createdAt =
    typeof createdAtRaw === 'string' && createdAtRaw.includes('T')
      ? createdAtRaw.split('T')[0]!
      : new Date().toISOString().split('T')[0]!
  const addressStr = typeof tenant.address === 'string' ? tenant.address : ''
  return {
    id,
    name,
    code,
    admin,
    adminEmail,
    employees,
    stores,
    status: pickStatus(tenant.status),
    industry,
    subscriptionPlan,
    createdAt,
    address: {
      street: addressStr.split(',')[0]?.trim() ?? '',
      city: String(tenant.city ?? ''),
      state: String(tenant.state ?? ''),
      country: String(tenant.country ?? 'India'),
    },
  }
}

/** Build POST body for `/api/admin/tenants` from the create-company form. */
export type NewCompanyFormState = {
  name: string
  code: string
  adminName: string
  adminEmail: string
  adminPhone: string
  industry: string
  subscriptionPlan: string
  address: { street: string; city: string; state: string; country: string }
}

export function buildCreateTenantPayload(form: NewCompanyFormState): Record<string, unknown> {
  const subdomain = form.code.toLowerCase().replace(/[^a-z0-9]/g, '')
  const addressObj: Record<string, string> = {}
  if (form.address.street) addressObj.street = form.address.street
  if (form.address.city) addressObj.city = form.address.city
  if (form.address.state) addressObj.state = form.address.state
  if (form.address.country) addressObj.country = form.address.country

  let plan = 'Basic'
  if (form.subscriptionPlan === 'enterprise') plan = 'Enterprise'
  else if (form.subscriptionPlan === 'professional') plan = 'Professional'
  else if (form.subscriptionPlan === 'trial') plan = 'Trial'

  const payload: Record<string, unknown> = {
    name: form.name.trim(),
    email: form.adminEmail.trim().toLowerCase(),
    subdomain,
    plan,
    primaryContact: form.adminName || undefined,
    primaryEmail: form.adminEmail || undefined,
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    language: 'en',
    dateFormat: 'DD/MM/YYYY',
  }
  if (form.adminPhone) payload.phone = form.adminPhone
  if (Object.keys(addressObj).length > 0) payload.address = addressObj
  return payload
}
