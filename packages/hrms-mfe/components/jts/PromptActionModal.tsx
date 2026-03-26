'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

export function PromptActionModal({
  open,
  onOpenChange,
  title,
  description,
  placeholder,
  defaultValue = '',
  confirmLabel,
  variant = 'default',
  required = false,
  multiline = true,
  onConfirm,
  loading,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  title: string
  description?: string
  placeholder?: string
  defaultValue?: string
  confirmLabel: string
  variant?: 'default' | 'destructive'
  required?: boolean
  multiline?: boolean
  onConfirm: (value: string) => void | Promise<void>
  loading?: boolean
}) {
  const [value, setValue] = useState(defaultValue)

  useEffect(() => {
    if (open) setValue(defaultValue)
  }, [open, defaultValue])

  const submit = async () => {
    const v = value.trim()
    if (required && !v) return
    await onConfirm(multiline ? value : v)
  }

  const InputEl = multiline ? (
    <Textarea
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={placeholder}
      rows={4}
      className="mt-2"
    />
  ) : (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={placeholder}
      className="mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
    />
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>
        <div>
          <Label className="text-sm">{placeholder || 'Response'}</Label>
          {InputEl}
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="button"
            variant={variant === 'destructive' ? 'destructive' : 'default'}
            disabled={loading || (required && !value.trim())}
            onClick={() => void submit()}
          >
            {loading ? '…' : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
