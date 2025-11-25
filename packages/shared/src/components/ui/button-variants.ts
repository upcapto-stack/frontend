import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-etelios-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-etelios-primary text-white hover:bg-etelios-primary-dark shadow-sm hover:scale-105',
        secondary:
          'border border-etelios-primary text-etelios-primary hover:bg-etelios-primary/5',
        ghost:
          'text-gray-700 hover:bg-gray-100',
        outline:
          'border border-gray-300 bg-white hover:bg-gray-50',
        danger:
          'bg-red-600 text-white hover:bg-red-700 shadow-sm',
        subtle:
          'bg-gray-100 text-gray-800 hover:bg-gray-200',
      },
      size: {
        xs: 'h-7 px-2 text-xs',
        sm: 'h-8 px-3 text-xs',
        md: 'h-9 px-4 text-sm',
        lg: 'h-10 px-5 text-base',
        icon: 'h-9 w-9',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

