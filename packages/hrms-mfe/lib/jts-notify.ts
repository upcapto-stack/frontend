import { toast } from 'sonner'

/** JTS / tasks UX — prefer over `alert()` (checklist §0 / §19). */
export const jtsToast = {
  success: (message: string) => toast.success(message),
  error: (message: string) => toast.error(message),
  info: (message: string) => toast.message(message),
}
