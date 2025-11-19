import type { ComponentProps, ReactNode } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

const buttonVariants = tv(
  {
    base: 'text-neutral-400 rounded-lg hover:text-neutral-100 hover:bg-neutral-800 disabled:opacity-50 disabled:pointer-events-none',

    variants: {
      size: {
        default: 'px-3 py-2',
        icon: 'p-2',
        'icon-sm': 'p-1',
      },
    },

    defaultVariants: {
      size: 'default',
    },
  },
  { twMerge: false }
)

type ButtonVariants = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants>

interface ButtonProps extends ButtonVariants {
  children: ReactNode
}

export const Button = ({
  size,
  className,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button className={buttonVariants({ size, className })} {...props}>
      {children}
    </button>
  )
}
