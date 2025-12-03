import { Slot } from '@radix-ui/react-slot'
import type { ComponentProps, ReactNode } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

const buttonVariants = tv(
  {
    base: 'text-neutral-400 rounded-lg hover:text-neutral-100 hover:bg-neutral-800 disabled:opacity-50 disabled:pointer-events-none aria-disabled:opacity-50 aria-disabled:pointer-events-none',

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

type ButtonProps = ButtonVariants & {
  children: ReactNode
  asChild?: boolean
}

export const Button = ({
  size,
  className,
  children,
  asChild,
  ...props
}: ButtonProps) => {
  const Component = asChild ? Slot : 'button'

  return (
    <Component className={buttonVariants({ size, className })} {...props}>
      {children}
    </Component>
  )
}
