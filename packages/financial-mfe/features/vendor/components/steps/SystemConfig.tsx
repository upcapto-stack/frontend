'use client'

import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import type { VendorFormValues } from '../../types/vendor.types'

export default function SystemConfig() {
  const { register, watch, setValue } = useFormContext<VendorFormValues>()
  const autoPurchaseAllowed = watch('autoPurchaseAllowed')

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label className="mb-1 block text-sm font-medium">Priority *</label>
        <select className="w-full rounded-md border px-3 py-2 text-sm" {...register('priority')}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Status *</label>
        <select className="w-full rounded-md border px-3 py-2 text-sm" {...register('status')}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="mb-1 block text-sm font-medium">Default Store</label>
        <Input {...register('defaultStore')} placeholder="Store name / code" />
      </div>
      <div className="md:col-span-2">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={Boolean(autoPurchaseAllowed)}
            onChange={(e) => setValue('autoPurchaseAllowed', e.target.checked)}
          />
          Auto Purchase Allowed
        </label>
      </div>
    </div>
  )
}
