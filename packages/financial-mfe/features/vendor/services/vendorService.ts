import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { financialMfeApiUrl } from '@/lib/financial-mfe-base-path'
import type { VendorFormValues, VendorPayload } from '../types/vendor.types'

function mapFormToPayload(values: VendorFormValues): VendorPayload {
  return {
    name: values.vendorName.trim(),
    vendorType: values.vendorType.trim(),
    gstNumber: values.gstNumber?.trim() || undefined,
    panNumber: values.panNumber?.trim() || undefined,
    contactPerson: values.contactPerson?.trim() || undefined,
    mobile: values.mobile.trim(),
    email: values.email?.trim() || undefined,
    address: values.address?.trim() || undefined,
    creditDays: Number(values.creditDays) || 0,
    paymentType: values.paymentType,
    creditLimit: Number(values.creditLimit) || 0,
    discount: Number(values.discount) || 0,
    supplyCategories: values.supplyCategories ?? [],
    brands: values.brands ?? [],
    deliveryDays: Number(values.deliveryDays) || 0,
    minOrderQty: Number(values.minOrderQty) || 0,
    priority: values.priority,
    autoPurchaseAllowed: Boolean(values.autoPurchaseAllowed),
    defaultStore: values.defaultStore?.trim() || undefined,
    status: values.status,
  }
}

export async function createVendor(values: VendorFormValues): Promise<unknown> {
  const payload = mapFormToPayload(values)
  const endpoints = [financialMfeApiUrl('/api/v1/vendors'), financialMfeApiUrl('/api/financial/vendors')]

  let lastError = 'Unable to create vendor'
  for (const url of endpoints) {
    try {
      const res = await fetchWithBrowserAuth(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.status === 404) continue
      if (!res.ok) {
        lastError = (await res.text().catch(() => '')) || `HTTP ${res.status}`
        continue
      }
      return (await res.json().catch(() => ({}))) as unknown
    } catch (e) {
      lastError = e instanceof Error ? e.message : 'Unable to create vendor'
    }
  }

  throw new Error(lastError)
}
