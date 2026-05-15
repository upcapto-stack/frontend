'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export interface DateRangePickerProps {
  dateFrom: string
  dateTo: string
  onChange: (next: { dateFrom: string; dateTo: string }) => void
  idPrefix?: string
}

export function DateRangePicker({ dateFrom, dateTo, onChange, idPrefix = 'dr' }: DateRangePickerProps) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="space-y-1">
        <Label htmlFor={`${idPrefix}-from`} className="text-xs text-gray-600 dark:text-gray-400">
          From
        </Label>
        <Input
          id={`${idPrefix}-from`}
          type="date"
          value={dateFrom}
          onChange={(e) => onChange({ dateFrom: e.target.value, dateTo })}
          className="w-[11rem]"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor={`${idPrefix}-to`} className="text-xs text-gray-600 dark:text-gray-400">
          To
        </Label>
        <Input
          id={`${idPrefix}-to`}
          type="date"
          value={dateTo}
          onChange={(e) => onChange({ dateFrom, dateTo: e.target.value })}
          className="w-[11rem]"
        />
      </div>
    </div>
  )
}
