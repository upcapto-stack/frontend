'use client'

import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { ReportStoreOption } from '@/core/api/reportsStoresApi'

/** Radix Select must not switch `value` between undefined and string — keep controlled with a sentinel. */
const STORE_SELECT_NONE = '__report_store_none__'

export function StoreFilter({
  stores,
  value,
  onChange,
  disabled,
  loading,
}: {
  stores: ReportStoreOption[]
  value: string
  onChange: (storeId: string) => void
  disabled?: boolean
  loading?: boolean
}) {
  const resolvedValue = value.trim() ? value : STORE_SELECT_NONE
  return (
    <div className="space-y-1">
      <Label className="text-xs text-gray-600 dark:text-gray-400">Store</Label>
      <Select
        value={resolvedValue}
        onValueChange={(v) => onChange(v === STORE_SELECT_NONE ? '' : v)}
        disabled={disabled || loading}
      >
        <SelectTrigger className="w-[220px]">
          <SelectValue placeholder={loading ? 'Loading stores…' : 'Select store'} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={STORE_SELECT_NONE}>
            {loading ? 'Loading stores…' : 'Select store'}
          </SelectItem>
          {stores.map((s) => (
            <SelectItem key={s.id} value={s.id}>
              {s.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
