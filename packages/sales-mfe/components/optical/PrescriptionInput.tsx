'use client'

import type { PrescriptionData } from '@/types/opticalOrder'

interface Props {
  label: 'RE' | 'LE'
  value: PrescriptionData
  onChange: (v: PrescriptionData) => void
}

const FIELD_CONFIG = [
  { key: 'sph' as const, label: 'SPH', step: 0.25, min: -20, max: 20 },
  { key: 'cyl' as const, label: 'CYL', step: 0.25, min: -6, max: 6 },
  { key: 'axis' as const, label: 'AXIS', step: 1, min: 0, max: 180 },
  { key: 'add' as const, label: 'ADD', step: 0.25, min: 0, max: 4 },
  { key: 'pd' as const, label: 'PD', step: 0.5, min: 50, max: 80 },
]

export function PrescriptionInput({ label, value, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <span className="w-8 text-sm font-bold text-gray-600 dark:text-gray-300">{label}</span>
      {FIELD_CONFIG.map(({ key, label: fieldLabel, step, min, max }) => (
        <div key={key} className="flex flex-col items-center">
          <span className="mb-0.5 text-xs text-gray-400">{fieldLabel}</span>
          <input
            type="number"
            step={step}
            min={min}
            max={max}
            value={value[key] ?? ''}
            onChange={(e) =>
              onChange({
                ...value,
                [key]: e.target.value === '' ? undefined : Number(e.target.value),
              })
            }
            className="w-16 rounded border border-gray-300 bg-white py-1 text-center text-sm dark:border-gray-600 dark:bg-gray-800"
            placeholder="—"
          />
        </div>
      ))}
    </div>
  )
}
