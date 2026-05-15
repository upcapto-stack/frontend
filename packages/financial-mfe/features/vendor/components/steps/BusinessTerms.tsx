'use client'

import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import type { VendorFormValues } from '../../types/vendor.types'

export default function BusinessTerms() {
  const {
    register,
    formState: { errors },
  } = useFormContext<VendorFormValues>()

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label className="mb-1 block text-sm font-medium">Credit Days *</label>
        <Input type="number" min={0} max={365} {...register('creditDays', { valueAsNumber: true })} />
        <p className="mt-1 text-xs text-red-600">{errors.creditDays?.message}</p>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Payment Type *</label>
        <select className="w-full rounded-md border px-3 py-2 text-sm" {...register('paymentType')}>
          <option value="advance">Advance</option>
          <option value="partial">Partial</option>
          <option value="credit">Credit</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Credit Limit</label>
        <Input type="number" min={0} {...register('creditLimit', { valueAsNumber: true })} />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Discount %</label>
        <Input type="number" min={0} max={100} {...register('discount', { valueAsNumber: true })} />
      </div>
    </div>
  )
}
