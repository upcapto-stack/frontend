'use client'

import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import type { VendorFormValues } from '../../types/vendor.types'

function toArray(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

export default function SupplyDetails() {
  const { watch, setValue, register } = useFormContext<VendorFormValues>()
  const categories = watch('supplyCategories') ?? []
  const brands = watch('brands') ?? []

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="md:col-span-2">
        <label className="mb-1 block text-sm font-medium">Supply Categories (comma separated)</label>
        <Input
          value={categories.join(', ')}
          onChange={(e) => setValue('supplyCategories', toArray(e.target.value))}
          placeholder="Lenses, Frames, Accessories"
        />
      </div>
      <div className="md:col-span-2">
        <label className="mb-1 block text-sm font-medium">Brands (comma separated)</label>
        <Input
          value={brands.join(', ')}
          onChange={(e) => setValue('brands', toArray(e.target.value))}
          placeholder="RayBan, Essilor"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Delivery Days</label>
        <Input type="number" min={0} max={60} {...register('deliveryDays', { valueAsNumber: true })} />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Minimum Order Qty</label>
        <Input type="number" min={0} {...register('minOrderQty', { valueAsNumber: true })} />
      </div>
    </div>
  )
}
