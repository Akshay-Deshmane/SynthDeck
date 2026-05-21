"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "no:peer no:relative no:flex no:size-4 no:shrink-0 no:items-center no:justify-center no:rounded-[4px] no:border no:border-input no:transition-colors no:outline-none no:group-has-disabled/field:opacity-50 no:after:absolute no:after:-inset-x-3 no:after:-inset-y-2 no:focus-visible:border-ring no:focus-visible:ring-3 no:focus-visible:ring-ring/50 no:disabled:cursor-not-allowed no:disabled:opacity-50 no:aria-invalid:border-destructive no:aria-invalid:ring-3 no:aria-invalid:ring-destructive/20 no:aria-invalid:aria-checked:border-primary no:dark:bg-input/30 no:dark:aria-invalid:border-destructive/50 no:dark:aria-invalid:ring-destructive/40 no:data-checked:border-primary no:data-checked:bg-primary no:data-checked:text-primary-foreground no:dark:data-checked:bg-primary",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="no:grid no:place-content-center no:text-current no:transition-none no:[&>svg]:size-3.5"
      >
        <CheckIcon
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
