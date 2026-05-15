'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

/** Controlled YYYY-MM value */
export function MonthPicker({
  value,
  onChange,
  id,
  label = 'Month',
}: {
  value: string
  onChange: (yyyyMm: string) => void
  id?: string
  label?: string
}) {
  const inputId = id ?? 'month-picker'
  return (
    <div className="space-y-1">
      <Label htmlFor={inputId} className="text-xs text-gray-600 dark:text-gray-400">
        {label}
      </Label>
      <Input id={inputId} type="month" value={value} onChange={(e) => onChange(e.target.value)} className="w-[11rem]" />
    </div>
  )
}
