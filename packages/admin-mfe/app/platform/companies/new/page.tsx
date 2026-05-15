'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import AdminLayout from '@/components/layout/AdminLayout'
import {
  ArrowLeft, Building2, User, Phone, Mail, MapPin, Package, Palette,
  Check, Copy, ChevronRight, ChevronLeft, Loader2, AlertCircle, CheckCircle2,
  Crown, Sparkles, ExternalLink,
} from 'lucide-react'

type Plan = 'Core' | 'Growth' | 'Enterprise'

interface TenantFormData {
  // Step 1 — Business Info
  businessName: string
  businessType: string
  gstNumber: string
  panNumber: string
  // Step 2 — Contact
  ownerName: string
  ownerEmail: string
  ownerPhone: string
  city: string
  state: string
  // Step 3 — Plan
  plan: Plan
  maxStores: number
  maxUsers: number
  // Step 4 — Modules
  modules: string[]
  // Step 5 — Branding
  logoUrl: string
  primaryColor: string
  secondaryColor: string
}

interface CreatedTenant {
  tenantId?: string
  _id?: string
  id?: string
  name?: string
  plan?: string
  plan_type?: string
  adminUser?: { email?: string; temporaryPassword?: string }
  superAdminUser?: { email?: string; temporaryPassword?: string }
}

const BUSINESS_TYPES = [
  'Optical Retail',
  'Café & Experience',
  'Technology',
  'Lifestyle & Electrical',
  'Healthcare',
  'Education',
  'Other',
]

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
  'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
  'Andaman and Nicobar Islands', 'Dadra and Nagar Haveli and Daman and Diu', 'Lakshadweep',
]

const MODULES: Array<{ id: string; name: string; icon: string; desc: string; defaultOn: boolean; coreAvailable: boolean }> = [
  { id: 'hrms',      name: 'HRMS',                icon: '👥', desc: 'Employee management, attendance, payroll',         defaultOn: true,  coreAvailable: true },
  { id: 'crm',       name: 'CRM',                 icon: '🤝', desc: 'Customer relationships, leads, follow-ups',        defaultOn: true,  coreAvailable: true },
  { id: 'inventory', name: 'Inventory',           icon: '📦', desc: 'Stock management, products, suppliers',            defaultOn: true,  coreAvailable: true },
  { id: 'sales',     name: 'Sales & POS',         icon: '💰', desc: 'Point of sale, billing, receipts',                 defaultOn: true,  coreAvailable: true },
  { id: 'financial', name: 'Financial',           icon: '📊', desc: 'Accounting, reports, tax management',              defaultOn: false, coreAvailable: false },
  { id: 'optical',   name: 'Optical Orders',      icon: '👓', desc: 'Prescription, lens orders, lab integration',       defaultOn: false, coreAvailable: false },
  { id: 'service',   name: 'Service Management',  icon: '🔧', desc: 'Service tickets, warranties, repairs',             defaultOn: false, coreAvailable: false },
  { id: 'analytics', name: 'Analytics',           icon: '📈', desc: 'Advanced reports and insights',                    defaultOn: false, coreAvailable: false },
]

const PLAN_CARDS: Array<{ id: Plan; price: string; badge: string; highlight: boolean; features: string[]; maxStores: number; maxUsers: number }> = [
  { id: 'Core',       price: '₹999/mo',   badge: 'Starter', highlight: false, maxStores: 1,   maxUsers: 10,
    features: ['Up to 1 store', 'Up to 10 users', 'Core modules only'] },
  { id: 'Growth',     price: '₹2,999/mo', badge: 'Popular', highlight: true,  maxStores: 5,   maxUsers: 50,
    features: ['Up to 5 stores', 'Up to 50 users', 'All modules'] },
  { id: 'Enterprise', price: '₹7,999/mo', badge: 'Premium', highlight: false, maxStores: 999, maxUsers: 9999,
    features: ['Unlimited stores', 'Unlimited users', 'All modules + priority support'] },
]

// Backend's Joi validator accepts Basic / Professional / Enterprise; map the
// UI-friendly Core / Growth / Enterprise labels to those.
const PLAN_MAP: Record<Plan, string> = {
  Core: 'Basic',
  Growth: 'Professional',
  Enterprise: 'Enterprise',
}

const INITIAL_FORM: TenantFormData = {
  businessName: '',
  businessType: '',
  gstNumber: '',
  panNumber: '',
  ownerName: '',
  ownerEmail: '',
  ownerPhone: '',
  city: '',
  state: '',
  plan: 'Growth',
  maxStores: 5,
  maxUsers: 50,
  modules: MODULES.filter(m => m.defaultOn).map(m => m.id),
  logoUrl: '',
  primaryColor: '#6366f1',
  secondaryColor: '#8b5cf6',
}

const STEP_LABELS = ['Business', 'Contact', 'Plan', 'Modules', 'Branding']

export default function NewTenantPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<TenantFormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof TenantFormData, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [createdTenant, setCreatedTenant] = useState<CreatedTenant | null>(null)
  const [showCredentials, setShowCredentials] = useState(false)
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const update = <K extends keyof TenantFormData>(k: K, v: TenantFormData[K]) => {
    setForm(prev => ({ ...prev, [k]: v }))
    setErrors(prev => { const next = { ...prev }; delete next[k]; return next })
  }

  function validateStep(s: number): boolean {
    const e: Partial<Record<keyof TenantFormData, string>> = {}
    if (s === 1) {
      if (!form.businessName.trim()) e.businessName = 'Required'
      if (!form.businessType) e.businessType = 'Required'
    } else if (s === 2) {
      if (!form.ownerName.trim()) e.ownerName = 'Required'
      if (!form.ownerEmail.trim()) e.ownerEmail = 'Required'
      else if (!/^\S+@\S+\.\S+$/.test(form.ownerEmail)) e.ownerEmail = 'Invalid email'
      if (!form.ownerPhone.trim()) e.ownerPhone = 'Required'
      if (!form.city.trim()) e.city = 'Required'
      if (!form.state) e.state = 'Required'
    } else if (s === 3) {
      if (!form.plan) e.plan = 'Required'
    } else if (s === 4) {
      if (form.modules.length === 0) e.modules = 'Select at least one module'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const selectPlan = (plan: Plan) => {
    const card = PLAN_CARDS.find(p => p.id === plan)
    if (!card) return
    setForm(prev => ({
      ...prev,
      plan,
      maxStores: card.maxStores,
      maxUsers: card.maxUsers,
      // Core tier restricts to coreAvailable modules; drop the rest.
      modules: plan === 'Core'
        ? prev.modules.filter(id => MODULES.find(m => m.id === id)?.coreAvailable)
        : prev.modules,
    }))
  }

  const toggleModule = (id: string) => {
    setForm(prev => ({
      ...prev,
      modules: prev.modules.includes(id)
        ? prev.modules.filter(m => m !== id)
        : [...prev.modules, id],
    }))
  }

  const next = () => { if (validateStep(step) && step < 5) setStep(s => s + 1) }
  const back = () => { if (step > 1) setStep(s => s - 1) }

  const copy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch { /* ignore */ }
  }

  const handleSubmit = async () => {
    if (!validateStep(5)) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      const res = await fetch('/api/tenants', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.businessName,
          businessType: form.businessType,
          gstNumber: form.gstNumber || undefined,
          panNumber: form.panNumber || undefined,
          email: form.ownerEmail,
          phone: form.ownerPhone,
          contact: {
            primaryContact: form.ownerName,
            primaryEmail: form.ownerEmail,
            primaryPhone: form.ownerPhone,
          },
          address: { city: form.city, state: form.state },
          plan: PLAN_MAP[form.plan] ?? form.plan,
          maxStores: form.maxStores,
          maxUsers: form.maxUsers,
          modules: form.modules,
          branding: {
            logoUrl: form.logoUrl || undefined,
            primaryColor: form.primaryColor,
            secondaryColor: form.secondaryColor,
          },
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data?.error?.message ?? data?.error ?? data?.message ?? `Failed (${res.status})`)
      }
      // Backend response shape varies: { success, data, tenantId?, adminUser?, superAdminUser? }.
      // Read tenantId from every plausible location so the credentials modal
      // surfaces the real ID instead of '?' regardless of which path served us.
      const created: CreatedTenant = {
        ...(data?.data ?? {}),
        tenantId:
          data?.tenantId
          ?? data?.data?.tenantId
          ?? data?.data?.id
          ?? data?.data?._id,
        adminUser: data?.adminUser ?? data?.data?.adminUser,
        superAdminUser: data?.superAdminUser ?? data?.data?.superAdminUser,
      }
      setCreatedTenant(created)
      setShowCredentials(true)
    } catch (err: unknown) {
      setSubmitError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  const resetForm = () => {
    setForm(INITIAL_FORM)
    setStep(1)
    setErrors({})
    setCreatedTenant(null)
    setShowCredentials(false)
    setSubmitError(null)
  }

  const goToTenant = () => {
    const id = createdTenant?.tenantId ?? createdTenant?.id ?? createdTenant?._id
    if (id) router.push(`/platform/companies/${encodeURIComponent(id)}/overview`)
  }

  // ─── Render ──────────────────────────────────────────────
  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => router.push('/super-admin?tab=tenants')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tenants
          </Button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Add Tenant</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Create a new company on the platform</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
            <span>Step {step} of 5</span>
            <span>{STEP_LABELS[step - 1]}</span>
          </div>
          <div className="flex items-center gap-1.5">
            {STEP_LABELS.map((label, i) => {
              const n = i + 1
              const done = n < step
              const active = n === step
              return (
                <div
                  key={label}
                  className={`flex-1 h-2 rounded-full transition-colors ${
                    done ? 'bg-blue-600' : active ? 'bg-blue-400' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              )
            })}
          </div>
        </div>

        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="p-6 sm:p-8">

            {/* STEP 1 — Business Information */}
            {step === 1 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Business Information</h2>
                    <p className="text-sm text-gray-500">Basic details about the new tenant</p>
                  </div>
                </div>

                <div>
                  <Label htmlFor="businessName">Business Name *</Label>
                  <Input
                    id="businessName"
                    value={form.businessName}
                    onChange={(e) => update('businessName', e.target.value)}
                    placeholder="e.g. Lenstrack Optical"
                  />
                  {errors.businessName && <p className="text-xs text-red-600 mt-1">{errors.businessName}</p>}
                </div>

                <div>
                  <Label htmlFor="businessType">Business Type *</Label>
                  <select
                    id="businessType"
                    value={form.businessType}
                    onChange={(e) => update('businessType', e.target.value)}
                    className="flex h-10 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Select a type…</option>
                    {BUSINESS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.businessType && <p className="text-xs text-red-600 mt-1">{errors.businessType}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Number</Label>
                    <Input
                      id="gstNumber"
                      value={form.gstNumber}
                      onChange={(e) => update('gstNumber', e.target.value.toUpperCase())}
                      placeholder="22AAAAA0000A1Z5"
                      maxLength={15}
                    />
                  </div>
                  <div>
                    <Label htmlFor="panNumber">PAN Number</Label>
                    <Input
                      id="panNumber"
                      value={form.panNumber}
                      onChange={(e) => update('panNumber', e.target.value.toUpperCase())}
                      placeholder="AAAAA0000A"
                      maxLength={10}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2 — Contact Details */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <User className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Contact Details</h2>
                    <p className="text-sm text-gray-500">Tenant owner and primary contact</p>
                  </div>
                </div>

                <div>
                  <Label htmlFor="ownerName">Owner Name *</Label>
                  <Input id="ownerName" value={form.ownerName} onChange={(e) => update('ownerName', e.target.value)} />
                  {errors.ownerName && <p className="text-xs text-red-600 mt-1">{errors.ownerName}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ownerEmail">Owner Email *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="ownerEmail"
                        type="email"
                        value={form.ownerEmail}
                        onChange={(e) => update('ownerEmail', e.target.value)}
                        placeholder="owner@example.com"
                        className="pl-9"
                      />
                    </div>
                    {errors.ownerEmail && <p className="text-xs text-red-600 mt-1">{errors.ownerEmail}</p>}
                  </div>
                  <div>
                    <Label htmlFor="ownerPhone">Owner Phone *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="ownerPhone"
                        type="tel"
                        value={form.ownerPhone}
                        onChange={(e) => update('ownerPhone', e.target.value)}
                        placeholder="+91-9876543210"
                        className="pl-9"
                      />
                    </div>
                    {errors.ownerPhone && <p className="text-xs text-red-600 mt-1">{errors.ownerPhone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input id="city" value={form.city} onChange={(e) => update('city', e.target.value)} className="pl-9" />
                    </div>
                    {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <Label htmlFor="state">State *</Label>
                    <select
                      id="state"
                      value={form.state}
                      onChange={(e) => update('state', e.target.value)}
                      className="flex h-10 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-background px-3 py-2 text-sm"
                    >
                      <option value="">Select a state…</option>
                      {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.state && <p className="text-xs text-red-600 mt-1">{errors.state}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3 — Subscription Plan */}
            {step === 3 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                    <Crown className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Subscription Plan</h2>
                    <p className="text-sm text-gray-500">Choose a tier — limits are editable below</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {PLAN_CARDS.map(card => {
                    const selected = form.plan === card.id
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => selectPlan(card.id)}
                        className={`relative text-left rounded-xl border-2 p-5 transition-all
                          ${selected
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 ring-2 ring-blue-500/30'
                            : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700'
                          }
                          ${card.highlight && !selected ? 'border-purple-300 dark:border-purple-700' : ''}
                        `}
                      >
                        {card.highlight && (
                          <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-purple-600 text-white">
                            <Sparkles className="h-3 w-3 mr-1" />
                            {card.badge}
                          </Badge>
                        )}
                        {!card.highlight && (
                          <Badge variant="outline" className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                            {card.badge}
                          </Badge>
                        )}
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-2">{card.id}</h3>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 my-2">{card.price}</p>
                        <ul className="space-y-2 mt-4">
                          {card.features.map(f => (
                            <li key={f} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                              <Check className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                        {selected && (
                          <div className="mt-4 flex items-center justify-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                            <CheckCircle2 className="h-4 w-4" />
                            Selected
                          </div>
                        )}
                      </button>
                    )
                  })}
                </div>

                {errors.plan && <p className="text-xs text-red-600">{errors.plan}</p>}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div>
                    <Label htmlFor="maxStores">Max Stores</Label>
                    <Input
                      id="maxStores"
                      type="number"
                      min={1}
                      value={form.maxStores}
                      onChange={(e) => update('maxStores', Number(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="maxUsers">Max Users</Label>
                    <Input
                      id="maxUsers"
                      type="number"
                      min={1}
                      value={form.maxUsers}
                      onChange={(e) => update('maxUsers', Number(e.target.value) || 0)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4 — Modules */}
            {step === 4 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <Package className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Modules & Services</h2>
                    <p className="text-sm text-gray-500">Select which modules this tenant can access</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MODULES.map(m => {
                    const checked = form.modules.includes(m.id)
                    const disabled = form.plan === 'Core' && !m.coreAvailable
                    return (
                      <label
                        key={m.id}
                        className={`relative flex items-start gap-3 p-4 rounded-lg border-2 transition-colors
                          ${checked
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700'
                          }
                          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                        `}
                        title={disabled ? 'Upgrade to Growth' : undefined}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={disabled}
                          onChange={() => !disabled && toggleModule(m.id)}
                          className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600"
                        />
                        <div className="text-2xl">{m.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold text-sm text-gray-900 dark:text-white">{m.name}</p>
                            {disabled && <Badge variant="outline" className="text-[10px]">Growth+</Badge>}
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{m.desc}</p>
                        </div>
                      </label>
                    )
                  })}
                </div>

                {errors.modules && <p className="text-xs text-red-600">{errors.modules}</p>}
              </div>
            )}

            {/* STEP 5 — Branding */}
            {step === 5 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-pink-100 dark:bg-pink-900/30 rounded-lg">
                    <Palette className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Branding</h2>
                    <p className="text-sm text-gray-500">Customize the tenant&apos;s look (can be updated later)</p>
                  </div>
                </div>

                <div>
                  <Label htmlFor="logoUrl">Logo URL</Label>
                  <Input
                    id="logoUrl"
                    type="url"
                    value={form.logoUrl}
                    onChange={(e) => update('logoUrl', e.target.value)}
                    placeholder="https://cdn.example.com/logo.png"
                  />
                  {form.logoUrl && (
                    <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-gray-500 mb-2">Preview:</p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={form.logoUrl}
                        alt="Logo preview"
                        className="h-16 object-contain"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="primaryColor">Primary Color</Label>
                    <div className="flex gap-2">
                      <input
                        id="primaryColor"
                        type="color"
                        value={form.primaryColor}
                        onChange={(e) => update('primaryColor', e.target.value)}
                        className="h-10 w-14 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                      />
                      <Input
                        type="text"
                        value={form.primaryColor}
                        onChange={(e) => update('primaryColor', e.target.value)}
                        className="flex-1 font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="secondaryColor">Secondary Color</Label>
                    <div className="flex gap-2">
                      <input
                        id="secondaryColor"
                        type="color"
                        value={form.secondaryColor}
                        onChange={(e) => update('secondaryColor', e.target.value)}
                        className="h-10 w-14 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                      />
                      <Input
                        type="text"
                        value={form.secondaryColor}
                        onChange={(e) => update('secondaryColor', e.target.value)}
                        className="flex-1 font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Color preview:</p>
                  <div className="flex gap-3">
                    <div
                      className="h-16 flex-1 rounded-lg flex items-center justify-center text-white font-semibold text-sm"
                      style={{ background: form.primaryColor }}
                    >
                      Primary
                    </div>
                    <div
                      className="h-16 flex-1 rounded-lg flex items-center justify-center text-white font-semibold text-sm"
                      style={{ background: form.secondaryColor }}
                    >
                      Secondary
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                  Branding can be updated anytime from the tenant detail page.
                </p>
              </div>
            )}

            {submitError && (
              <div className="mt-6 flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700 dark:text-red-300">{submitError}</p>
              </div>
            )}

          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button variant="outline" onClick={back} disabled={step === 1 || submitting}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          {step < 5 ? (
            <Button onClick={next} className="bg-blue-600 hover:bg-blue-700">
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={submitting} className="bg-green-600 hover:bg-green-700">
              {submitting
                ? <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                : <CheckCircle2 className="h-4 w-4 mr-2" />
              }
              Create Tenant
            </Button>
          )}
        </div>

      </div>

      {/* Credentials modal */}
      {showCredentials && createdTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Tenant Created Successfully!</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {createdTenant.name ?? form.businessName} · {createdTenant.plan ?? createdTenant.plan_type ?? form.plan}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="space-y-3 bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                {(() => {
                  const rows: Array<{ label: string; value: string; field: string; mono?: boolean }> = []
                  const id = createdTenant.tenantId ?? createdTenant.id ?? createdTenant._id ?? ''
                  if (id) rows.push({ label: 'Tenant ID', value: id, field: 'id', mono: true })
                  const email = createdTenant.adminUser?.email ?? createdTenant.superAdminUser?.email ?? ''
                  if (email) rows.push({ label: 'Admin Email', value: email, field: 'email' })
                  const pw = createdTenant.adminUser?.temporaryPassword ?? createdTenant.superAdminUser?.temporaryPassword ?? ''
                  if (pw) rows.push({ label: 'Temporary Password', value: pw, field: 'password', mono: true })
                  rows.push({ label: 'Login URL', value: 'http://localhost:3000/auth/login', field: 'url' })

                  return rows.map((row, idx) => (
                    <div key={row.field}>
                      {idx > 0 && <div className="border-t border-gray-200 dark:border-gray-700 my-3" />}
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs text-gray-500 dark:text-gray-400">{row.label}</p>
                          <p className={`text-sm font-medium text-gray-900 dark:text-white truncate ${row.mono ? 'font-mono' : ''}`}>
                            {row.value}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copy(row.value, row.field)}
                          className="flex-shrink-0"
                        >
                          {copiedField === row.field ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  ))
                })()}
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  const id = createdTenant.tenantId ?? createdTenant.id ?? createdTenant._id ?? ''
                  const email = createdTenant.adminUser?.email ?? createdTenant.superAdminUser?.email ?? ''
                  const pw = createdTenant.adminUser?.temporaryPassword ?? createdTenant.superAdminUser?.temporaryPassword ?? ''
                  copy(
                    `Tenant: ${createdTenant.name ?? form.businessName}\nTenant ID: ${id}\nAdmin Email: ${email}\nPassword: ${pw}\nLogin URL: http://localhost:3000/auth/login`,
                    'all',
                  )
                }}
              >
                {copiedField === 'all' ? (
                  <><Check className="h-4 w-4 mr-2 text-green-500" /> Copied!</>
                ) : (
                  <><Copy className="h-4 w-4 mr-2" /> Copy All</>
                )}
              </Button>

              <div className="flex gap-2 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  Share these credentials with the tenant owner. Password must be changed on first login.
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex gap-2">
              <Button
                onClick={resetForm}
                variant="outline"
                className="flex-1"
              >
                Create Another Tenant
              </Button>
              <Button
                onClick={goToTenant}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                Go to Tenant Dashboard
                <ExternalLink className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      )}

    </AdminLayout>
  )
}
