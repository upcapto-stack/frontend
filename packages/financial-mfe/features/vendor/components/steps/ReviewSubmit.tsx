'use client'

import type { VendorFormValues } from '../../types/vendor.types'

type ReviewSubmitProps = {
  values: VendorFormValues
  onEdit: (step: number) => void
}

function Section({
  title,
  step,
  rows,
  onEdit,
}: {
  title: string
  step: number
  rows: Array<[string, string | number | boolean | undefined]>
  onEdit: (step: number) => void
}) {
  return (
    <div className="rounded border bg-gray-50 p-3">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-semibold">{title}</h4>
        <button className="text-sm text-blue-600" onClick={() => onEdit(step)} type="button">
          Edit
        </button>
      </div>
      <div className="grid grid-cols-1 gap-1 text-sm md:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label}>
            <span className="text-gray-500">{label}: </span>
            <span className="font-medium">{String(value ?? '-')}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ReviewSubmit({ values, onEdit }: ReviewSubmitProps) {
  return (
    <div className="space-y-3">
      <Section
        title="Basic Details"
        step={0}
        onEdit={onEdit}
        rows={[
          ['Vendor Name', values.vendorName],
          ['Vendor Type', values.vendorType],
          ['GST Number', values.gstNumber],
          ['PAN Number', values.panNumber],
        ]}
      />
      <Section
        title="Contact Details"
        step={1}
        onEdit={onEdit}
        rows={[
          ['Contact Person', values.contactPerson],
          ['Mobile', values.mobile],
          ['Email', values.email],
          ['Address', values.address],
        ]}
      />
      <Section
        title="Business Terms"
        step={2}
        onEdit={onEdit}
        rows={[
          ['Credit Days', values.creditDays],
          ['Payment Type', values.paymentType],
          ['Credit Limit', values.creditLimit],
          ['Discount', values.discount],
        ]}
      />
      <Section
        title="Supply Details"
        step={3}
        onEdit={onEdit}
        rows={[
          ['Supply Categories', values.supplyCategories.join(', ')],
          ['Brands', values.brands.join(', ')],
          ['Delivery Days', values.deliveryDays],
          ['Min Order Qty', values.minOrderQty],
        ]}
      />
      <Section
        title="System Config"
        step={4}
        onEdit={onEdit}
        rows={[
          ['Priority', values.priority],
          ['Auto Purchase', values.autoPurchaseAllowed ? 'Yes' : 'No'],
          ['Default Store', values.defaultStore],
          ['Status', values.status],
        ]}
      />
    </div>
  )
}
