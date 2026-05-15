'use client'

import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import type { VendorFormValues } from '../../types/vendor.types'

export default function BasicDetails() {
  const {
    register,
    formState: { errors },
  } = useFormContext<VendorFormValues>()

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label className="mb-1 block text-sm font-medium">Vendor Name *</label>
        <Input {...register('vendorName')} />
        <p className="mt-1 text-xs text-red-600">{errors.vendorName?.message}</p>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Vendor Type *</label>
        <select className="w-full rounded-md border px-3 py-2 text-sm" {...register('vendorType')}>
          <option value="">Select type</option>
          <option value="manufacturer">Manufacturer</option>
          <option value="distributor">Distributor</option>
          <option value="service">Service Provider</option>
          <option value="local">Local Supplier</option>
        </select>
        <p className="mt-1 text-xs text-red-600">{errors.vendorType?.message}</p>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">GST Number</label>
        <Input {...register('gstNumber')} placeholder="27ABCDE1234F1Z5" />
        <p className="mt-1 text-xs text-red-600">{errors.gstNumber?.message}</p>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">PAN Number</label>
        <Input {...register('panNumber')} placeholder="ABCDE1234F" />
        <p className="mt-1 text-xs text-red-600">{errors.panNumber?.message}</p>
      </div>
    </div>
  )
}
