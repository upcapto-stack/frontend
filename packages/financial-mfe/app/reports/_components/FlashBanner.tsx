'use client'

import { Button } from '@/components/ui/button'

export function FlashBanner({
  tone,
  message,
  onDismiss,
}: {
  tone: 'success' | 'error'
  message: string
  onDismiss: () => void
}) {
  const cls =
    tone === 'success'
      ? 'border-green-200 bg-green-50 text-green-900 dark:border-green-900 dark:bg-green-950/50 dark:text-green-100'
      : 'border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100'
  return (
    <div className={`flex items-start justify-between gap-3 rounded-lg border px-3 py-2 text-sm ${cls}`}>
      <span>{message}</span>
      <Button type="button" variant="ghost" size="sm" className="h-7 shrink-0 px-2" onClick={onDismiss}>
        Dismiss
      </Button>
    </div>
  )
}
