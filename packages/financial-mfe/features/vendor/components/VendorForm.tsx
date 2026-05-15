'use client'

import { useEffect, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import Stepper from './Stepper'
import BasicDetails from './steps/BasicDetails'
import ContactDetails from './steps/ContactDetails'
import BusinessTerms from './steps/BusinessTerms'
import SupplyDetails from './steps/SupplyDetails'
import SystemConfig from './steps/SystemConfig'
import ReviewSubmit from './steps/ReviewSubmit'
import { useCreateVendor } from '../hooks/useCreateVendor'
import { defaultVendorFormValues, vendorFormSchema, type VendorFormValues } from '../types/vendor.types'

type VendorFormProps = {
  existingVendorNames: string[]
  onCancel: () => void
  onSuccess: () => void
}

const stepLabels = [
  'Basic Details',
  'Contact Info',
  'Business Terms',
  'Supply Details',
  'System Config',
  'Review & Submit',
]

const stepFieldKeys: Array<Array<keyof VendorFormValues>> = [
  ['vendorName', 'vendorType', 'gstNumber', 'panNumber'],
  ['contactPerson', 'mobile', 'email', 'address'],
  ['creditDays', 'paymentType', 'creditLimit', 'discount'],
  ['supplyCategories', 'brands', 'deliveryDays', 'minOrderQty'],
  ['priority', 'autoPurchaseAllowed', 'defaultStore', 'status'],
  [],
]

const stepComponents = [BasicDetails, ContactDetails, BusinessTerms, SupplyDetails, SystemConfig]

export default function VendorForm({ existingVendorNames, onCancel, onSuccess }: VendorFormProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [stepError, setStepError] = useState<string | null>(null)
  const [isCurrentStepValid, setIsCurrentStepValid] = useState(false)
  const createVendor = useCreateVendor()

  const normalizedNames = useMemo(
    () => new Set(existingVendorNames.map((n) => n.trim().toLowerCase()).filter(Boolean)),
    [existingVendorNames]
  )

  const methods = useForm<VendorFormValues>({
    resolver: zodResolver(vendorFormSchema),
    mode: 'onChange',
    defaultValues: defaultVendorFormValues,
  })

  const currentFields = stepFieldKeys[currentStep]
  const CurrentComponent = currentStep < stepComponents.length ? stepComponents[currentStep] : null

  useEffect(() => {
    let active = true
    const validate = async () => {
      if (currentStep === stepLabels.length - 1) {
        if (active) setIsCurrentStepValid(true)
        return
      }
      const valid = await methods.trigger(currentFields)
      if (!active) return
      const values = methods.getValues()
      const duplicateName = currentStep === 0 && normalizedNames.has(values.vendorName.trim().toLowerCase())
      setIsCurrentStepValid(valid && !duplicateName)
      if (!duplicateName) setStepError(null)
    }
    void validate()
    const subscription = methods.watch(() => void validate())
    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [currentStep, methods, currentFields, normalizedNames])

  const handleNext = async () => {
    setStepError(null)
    const valid = await methods.trigger(currentFields)
    if (!valid) return
    const values = methods.getValues()
    if (currentStep === 0 && normalizedNames.has(values.vendorName.trim().toLowerCase())) {
      setStepError('Vendor name already exists')
      return
    }
    setCurrentStep((s) => Math.min(s + 1, stepLabels.length - 1))
  }

  const handleBack = () => {
    setStepError(null)
    setCurrentStep((s) => Math.max(s - 1, 0))
  }

  const handleSubmit = methods.handleSubmit(async (values) => {
    await createVendor.mutateAsync(values)
    onSuccess()
  })

  return (
    <FormProvider {...methods}>
      <div className="space-y-4">
        <Stepper steps={stepLabels} currentStep={currentStep} />

        {CurrentComponent ? (
          <CurrentComponent />
        ) : (
          <ReviewSubmit values={methods.getValues()} onEdit={(step) => setCurrentStep(step)} />
        )}

        {(stepError || createVendor.error) && (
          <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {stepError || (createVendor.error instanceof Error ? createVendor.error.message : 'Failed to create vendor')}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <Button type="button" variant="outline" onClick={currentStep === 0 ? onCancel : handleBack}>
            {currentStep === 0 ? 'Cancel' : 'Back'}
          </Button>
          {currentStep < stepLabels.length - 1 ? (
            <Button type="button" onClick={handleNext} disabled={!isCurrentStepValid}>
              Next
            </Button>
          ) : (
            <Button type="button" onClick={handleSubmit} disabled={createVendor.isPending}>
              {createVendor.isPending ? 'Submitting...' : 'Submit Vendor'}
            </Button>
          )}
        </div>
      </div>
    </FormProvider>
  )
}
