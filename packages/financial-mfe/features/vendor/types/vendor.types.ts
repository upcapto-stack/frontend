import { z } from 'zod'

export const PAYMENT_TYPES = ['advance', 'partial', 'credit'] as const
export const PRIORITY_TYPES = ['high', 'medium', 'low'] as const
export const VENDOR_STATUS_TYPES = ['active', 'inactive'] as const

export const basicDetailsSchema = z.object({
  vendorName: z.string().trim().min(2, 'Vendor name is required'),
  vendorType: z.string().trim().min(1, 'Vendor type is required'),
  gstNumber: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine((v) => !v || /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v), {
      message: 'Invalid GST format',
    }),
  panNumber: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine((v) => !v || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(v), { message: 'Invalid PAN format' }),
})

export const contactDetailsSchema = z.object({
  contactPerson: z.string().trim().optional().or(z.literal('')),
  mobile: z
    .string()
    .trim()
    .min(10, 'Mobile number is required')
    .regex(/^[6-9]\d{9}$/, 'Invalid mobile number'),
  email: z.string().trim().optional().or(z.literal('')).refine((v) => !v || z.string().email().safeParse(v).success, {
    message: 'Invalid email address',
  }),
  address: z.string().trim().optional().or(z.literal('')),
})

export const businessTermsSchema = z.object({
  creditDays: z.coerce.number().min(0, 'Credit days is required').max(365, 'Credit days must be <= 365'),
  paymentType: z.enum(PAYMENT_TYPES, { message: 'Payment type is required' }),
  creditLimit: z.coerce.number().min(0, 'Credit limit cannot be negative').optional(),
  discount: z.coerce.number().min(0, 'Discount cannot be negative').max(100, 'Discount cannot exceed 100').optional(),
})

export const supplyDetailsSchema = z.object({
  supplyCategories: z.array(z.string().trim()).default([]),
  brands: z.array(z.string().trim()).default([]),
  deliveryDays: z.coerce.number().min(0).max(60).optional(),
  minOrderQty: z.coerce.number().min(0).optional(),
})

export const systemConfigSchema = z.object({
  priority: z.enum(PRIORITY_TYPES, { message: 'Priority is required' }),
  autoPurchaseAllowed: z.boolean().default(false),
  defaultStore: z.string().trim().optional().or(z.literal('')),
  status: z.enum(VENDOR_STATUS_TYPES, { message: 'Status is required' }),
})

export const vendorFormSchema = basicDetailsSchema
  .merge(contactDetailsSchema)
  .merge(businessTermsSchema)
  .merge(supplyDetailsSchema)
  .merge(systemConfigSchema)

export type VendorFormValues = z.infer<typeof vendorFormSchema>

export type VendorPayload = {
  name: string
  vendorType: string
  gstNumber?: string
  panNumber?: string
  contactPerson?: string
  mobile: string
  email?: string
  address?: string
  creditDays: number
  paymentType: string
  creditLimit?: number
  discount?: number
  supplyCategories?: string[]
  brands?: string[]
  deliveryDays?: number
  minOrderQty?: number
  priority: string
  autoPurchaseAllowed: boolean
  defaultStore?: string
  status: 'active' | 'inactive'
}

export const defaultVendorFormValues: VendorFormValues = {
  vendorName: '',
  vendorType: '',
  gstNumber: '',
  panNumber: '',
  contactPerson: '',
  mobile: '',
  email: '',
  address: '',
  creditDays: 30,
  paymentType: 'credit',
  creditLimit: 0,
  discount: 0,
  supplyCategories: [],
  brands: [],
  deliveryDays: 0,
  minOrderQty: 0,
  priority: 'medium',
  autoPurchaseAllowed: false,
  defaultStore: '',
  status: 'active',
}
