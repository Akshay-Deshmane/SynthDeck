"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Toggle as TogglePrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

const toggleVariants = cva(
  "no:group/toggle no:inline-flex no:items-center no:justify-center no:gap-1 no:rounded-lg no:text-sm no:font-medium no:whitespace-nowrap no:transition-all no:outline-none no:hover:bg-muted no:hover:text-foreground no:focus-visible:border-ring no:focus-visible:ring-[3px] no:focus-visible:ring-ring/50 no:disabled:pointer-events-none no:disabled:opacity-50 no:aria-invalid:border-destructive no:aria-invalid:ring-destructive/20 no:aria-pressed:bg-muted no:data-[state=on]:bg-muted no:dark:aria-invalid:ring-destructive/40 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4",
  {
    variants: {
      variant: {
        default: "no:bg-transparent",
        outline: "no:border no:border-input no:bg-transparent no:hover:bg-muted",
      },
      size: {
        default:
          "no:h-8 no:min-w-8 no:px-2.5 no:has-data-[icon=inline-end]:pr-2 no:has-data-[icon=inline-start]:pl-2",
        sm: "no:h-7 no:min-w-7 no:rounded-[min(var(--radius-md),12px)] no:px-2.5 no:text-[0.8rem] no:has-data-[icon=inline-end]:pr-1.5 no:has-data-[icon=inline-start]:pl-1.5 no:[&_svg:not([class*=size-])]:size-3.5",
        lg: "no:h-9 no:min-w-9 no:px-2.5 no:has-data-[icon=inline-end]:pr-2 no:has-data-[icon=inline-start]:pl-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
