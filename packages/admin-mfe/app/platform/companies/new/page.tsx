'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import AdminLayout from '@/components/layout/AdminLayout'
import {
  ArrowLeft, Building2, Mail, CreditCard, Save, X, Copy, Check,
  AlertCircle, CheckCircle2, Loader2, Users
} from 'lucide-react'
import { createTenant } from '@/lib/api/super-admin-api'
import type { CreateTenantPayload, CreateTenantResponse } from '@/lib/api/super-admin.types'

type PlanType = CreateTenantPayload['plan_type']

interface FormState {
  name: string
  slug: string
  owner_email: string
  plan_type: PlanType
  max_users: number
}

interface CreatedTenantData {
  tenantName: string
  adminEmail: string
  adminPassword: string
  superAdminEmail?: string
  superAdminPassword?: string
}

const PLAN_OPTIONS: Array<{
  id: PlanType
  name: string
  description: string
  defaultUsers: number
}> = [
  { id: 'starter', name: 'Starter', description: 'For small teams getting started', defaultUsers: 25 },
  { id: 'professional', name: 'Professional', description: 'For growing organizations', defaultUsers: 100 },
  { id: 'enterprise', name: 'Enterprise', description: 'For large organizations', defaultUsers: 1000 },
]

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

export default function NewCompanyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [createdTenantData, setCreatedTenantData] = useState<CreatedTenantData | null>(null)
  const [copiedField, setCopiedField] = useState<string>('')
  const [confirmSaved, setConfirmSaved] = useState(false)

  const [form, setForm] = useState<FormState>({
    name: '',
    slug: '',
    owner_email: '',
    plan_type: 'starter',
    max_users: 25,
  })

  const handleNameChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      name: value,
      // Auto-fill slug only while it's empty or matches the previous auto-slug
      slug: prev.slug && prev.slug !== slugify(prev.name) ? prev.slug : slugify(value),
    }))
  }

  const handlePlanChange = (plan_type: PlanType) => {
    const preset = PLAN_OPTIONS.find((p) => p.id === plan_type)
    setForm((prev) => ({
      ...prev,
      plan_type,
      // Update max_users to plan default only if user is on the previous default
      max_users:
        preset && prev.max_users === PLAN_OPTIONS.find((p) => p.id === prev.plan_type)?.defaultUsers
          ? preset.defaultUsers
          : prev.max_users,
    }))
  }

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(''), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleCloseModal = () => {
    if (!confirmSaved) {
      const confirmed = window.confirm(
        'Have you saved the temporary passwords?\n\nOnce you close this modal, you will NOT be able to retrieve these passwords again.'
      )
      if (!confirmed) return
    }
    setShowPasswordModal(false)
    setCreatedTenantData(null)
    setConfirmSaved(false)
    router.push('/super-admin?tab=tenants')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    setSubmitSuccess(null)
    setLoading(true)

    try {
      const payload: CreateTenantPayload = {
        name: form.name.trim(),
        owner_email: form.owner_email.trim().toLowerCase(),
        plan_type: form.plan_type,
        max_users: form.max_users,
      }
      const slugTrimmed = form.slug.trim()
      if (slugTrimmed) payload.slug = slugTrimmed

      const result: CreateTenantResponse = await createTenant(payload)

      // Conditional temporary-password modal — only shown if backend returns adminUser
      if (result.adminUser?.temporaryPassword) {
        setCreatedTenantData({
          tenantName: result.data?.name ?? form.name,
          adminEmail: result.adminUser.email ?? form.owner_email,
          adminPassword: result.adminUser.temporaryPassword,
          superAdminEmail: result.superAdminUser?.email,
          superAdminPassword: result.superAdminUser?.temporaryPassword,
        })
        setShowPasswordModal(true)
        return
      }

      setSubmitSuccess('Tenant created successfully')
      setTimeout(() => router.push('/super-admin?tab=tenants'), 800)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setSubmitError(e?.error?.message ?? 'Failed to create tenant. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const canSubmit = !loading && form.name.trim().length >= 2 && form.owner_email.includes('@') && form.max_users > 0

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="max-w-3xl mx-auto">

          {/* Header */}
          <div className="mb-6">
            <Button variant="outline" onClick={() => router.back()} className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Create New Tenant
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Provision a new tenant with owner credentials and a subscription plan.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {submitError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-700 dark:bg-red-900/20 dark:text-red-200"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <p className="text-sm">{submitError}</p>
              </div>
            )}
            {submitSuccess && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800 dark:border-green-700 dark:bg-green-900/20 dark:text-green-200"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <p className="text-sm">{submitSuccess}</p>
              </div>
            )}

            {/* Identity */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2 text-blue-500" />
                  Tenant Identity
                </CardTitle>
                <CardDescription>Organization name and unique slug</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Tenant Name *</Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="Acme Corporation"
                    required
                    minLength={2}
                    maxLength={200}
                  />
                </div>
                <div>
                  <Label htmlFor="slug">Slug</Label>
                  <Input
                    id="slug"
                    value={form.slug}
                    onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value.toLowerCase() }))}
                    placeholder="acme-corporation"
                    pattern="[a-z0-9-]+"
                    title="Lowercase letters, numbers, and hyphens only"
                    className="font-mono"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Auto-generated from tenant name. Used in URLs and the dashboard subdomain.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Owner */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="h-5 w-5 mr-2 text-green-500" />
                  Tenant Owner
                </CardTitle>
                <CardDescription>
                  The owner will receive a temporary password and be prompted to change it on first login.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="owner_email">Owner Email *</Label>
                  <Input
                    id="owner_email"
                    type="email"
                    value={form.owner_email}
                    onChange={(e) => setForm((p) => ({ ...p, owner_email: e.target.value }))}
                    placeholder="admin@acme.com"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Plan */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2 text-purple-500" />
                  Subscription Plan
                </CardTitle>
                <CardDescription>Plan tier and user seat limit</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {PLAN_OPTIONS.map((plan) => {
                    const selected = form.plan_type === plan.id
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => handlePlanChange(plan.id)}
                        className={`p-4 border-2 rounded-lg text-left transition-all ${
                          selected
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <h3 className="font-semibold capitalize text-gray-900 dark:text-white">{plan.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{plan.description}</p>
                        <p className="text-xs text-gray-500 mt-2">Default: {plan.defaultUsers} users</p>
                      </button>
                    )
                  })}
                </div>
                <div>
                  <Label htmlFor="max_users" className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gray-500" />
                    Max Users *
                  </Label>
                  <Input
                    id="max_users"
                    type="number"
                    min={1}
                    max={100000}
                    value={form.max_users}
                    onChange={(e) => setForm((p) => ({ ...p, max_users: Math.max(1, parseInt(e.target.value, 10) || 0) }))}
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Seat limit for this tenant. Override plan default if needed.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-4 pt-2">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!canSubmit}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                {loading ? 'Creating...' : 'Create Tenant'}
              </Button>
            </div>

          </form>
        </div>
      </div>

      {/* Temporary-password modal (only shown if backend returns adminUser.temporaryPassword) */}
      {showPasswordModal && createdTenantData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl bg-white dark:bg-gray-800 border-2 border-yellow-500 dark:border-yellow-600 shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
              <CardTitle className="flex items-center text-xl">
                <AlertCircle className="h-5 w-5 mr-2" />
                Temporary Passwords — Save Immediately
              </CardTitle>
              <CardDescription className="text-yellow-100">
                These passwords will not be shown again. Copy and save them now.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">

              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                  Created: {createdTenantData.tenantName}
                </h3>
              </div>

              {/* Admin User */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center">
                  <Mail className="h-4 w-4 mr-2 text-green-600" />
                  Tenant Owner Credentials
                </h4>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="flex gap-2">
                    <Input value={createdTenantData.adminEmail} readOnly className="flex-1 font-mono bg-gray-50 dark:bg-gray-900" />
                    <Button type="button" variant="outline" size="sm" onClick={() => copyToClipboard(createdTenantData.adminEmail, 'adminEmail')}>
                      {copiedField === 'adminEmail' ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Temporary Password</Label>
                  <div className="flex gap-2">
                    <Input
                      value={createdTenantData.adminPassword}
                      readOnly
                      className="flex-1 font-mono text-lg font-bold bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 dark:border-yellow-600"
                    />
                    <Button type="button" variant="outline" size="sm" onClick={() => copyToClipboard(createdTenantData.adminPassword, 'adminPassword')} className="border-yellow-500 dark:border-yellow-600">
                      {copiedField === 'adminPassword' ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Super Admin (if returned) */}
              {createdTenantData.superAdminEmail && createdTenantData.superAdminPassword && (
                <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-purple-600" />
                    Super Admin Credentials
                  </h4>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <div className="flex gap-2">
                      <Input value={createdTenantData.superAdminEmail} readOnly className="flex-1 font-mono bg-gray-50 dark:bg-gray-900" />
                      <Button type="button" variant="outline" size="sm" onClick={() => copyToClipboard(createdTenantData.superAdminEmail!, 'superAdminEmail')}>
                        {copiedField === 'superAdminEmail' ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Temporary Password</Label>
                    <div className="flex gap-2">
                      <Input
                        value={createdTenantData.superAdminPassword}
                        readOnly
                        className="flex-1 font-mono text-lg font-bold bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 dark:border-yellow-600"
                      />
                      <Button type="button" variant="outline" size="sm" onClick={() => copyToClipboard(createdTenantData.superAdminPassword!, 'superAdminPassword')} className="border-yellow-500 dark:border-yellow-600">
                        {copiedField === 'superAdminPassword' ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Security notice */}
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-lg p-4">
                <h5 className="text-sm font-semibold text-red-900 dark:text-red-100 mb-2 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Security Notice
                </h5>
                <ul className="text-sm text-red-800 dark:text-red-200 space-y-1 list-disc list-inside">
                  <li>Passwords must be changed on first login</li>
                  <li>Copy and save them securely before closing this dialog</li>
                  <li>You will not be able to retrieve these passwords again</li>
                </ul>
              </div>

              {/* Confirmation */}
              <div className="flex items-start space-x-3 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                <input
                  type="checkbox"
                  id="confirmSaved"
                  checked={confirmSaved}
                  onChange={(e) => setConfirmSaved(e.target.checked)}
                  className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="confirmSaved" className="text-sm text-gray-900 dark:text-gray-100 cursor-pointer">
                  <span className="font-semibold">I have saved these passwords securely.</span>
                  <br />
                  <span className="text-gray-600 dark:text-gray-400">
                    I understand they cannot be recovered after closing this dialog.
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={!confirmSaved}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Continue to Tenants
                </Button>
              </div>

            </CardContent>
          </Card>
        </div>
      )}
    </AdminLayout>
  )
}
