'use client'

import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import type { VendorFormValues } from '../../types/vendor.types'

export default function ContactDetails() {
  const {
    register,
    formState: { errors },
  } = useFormContext<VendorFormValues>()

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label className="mb-1 block text-sm font-medium">Contact Person</label>
        <Input {...register('contactPerson')} />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Mobile *</label>
        <Input {...register('mobile')} placeholder="9876543210" />
        <p className="mt-1 text-xs text-red-600">{errors.mobile?.message}</p>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Email</label>
        <Input {...register('email')} type="email" />
        <p className="mt-1 text-xs text-red-600">{errors.email?.message}</p>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Address</label>
        <Input {...register('address')} />
      </div>
    </div>
  )
}
