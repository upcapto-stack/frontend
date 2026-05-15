'use client'

import { Button } from '@/components/ui/button'

export interface PlanGateMessageProps {
  feature: string
  requiredPlan: 'GROWTH' | 'ENTERPRISE'
}

export function PlanGateMessage({ feature, requiredPlan }: PlanGateMessageProps) {
  return (
    <div className="flex h-64 flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900/50">
      <span className="mb-4 text-4xl" aria-hidden>
        🔒
      </span>
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{feature}</h3>
      <p className="mt-2 max-w-md text-center text-sm text-gray-500 dark:text-gray-400">
        This report is available on the {requiredPlan} plan.
      </p>
      <Button className="mt-4" type="button" size="sm">
        Upgrade plan
      </Button>
    </div>
  )
}
