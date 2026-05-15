import { useMutation } from '@tanstack/react-query'
import { createVendor } from '../services/vendorService'
import type { VendorFormValues } from '../types/vendor.types'

export function useCreateVendor() {
  return useMutation({
    mutationFn: async (values: VendorFormValues) => createVendor(values),
  })
}
