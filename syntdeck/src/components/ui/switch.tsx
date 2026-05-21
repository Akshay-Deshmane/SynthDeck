"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "no:peer no:group/switch no:relative no:inline-flex no:shrink-0 no:items-center no:rounded-full no:border no:border-transparent no:transition-all no:outline-none no:after:absolute no:after:-inset-x-3 no:after:-inset-y-2 no:focus-visible:border-ring no:focus-visible:ring-3 no:focus-visible:ring-ring/50 no:aria-invalid:border-destructive no:aria-invalid:ring-3 no:aria-invalid:ring-destructive/20 no:data-[size=default]:h-[18.4px] no:data-[size=default]:w-[32px] no:data-[size=sm]:h-[14px] no:data-[size=sm]:w-[24px] no:dark:aria-invalid:border-destructive/50 no:dark:aria-invalid:ring-destructive/40 no:data-checked:bg-primary no:data-unchecked:bg-input no:dark:data-unchecked:bg-input/80 no:data-disabled:cursor-not-allowed no:data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="no:pointer-events-none no:block no:rounded-full no:bg-background no:ring-0 no:transition-transform no:group-data-[size=default]/switch:size-4 no:group-data-[size=sm]/switch:size-3 no:group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] no:group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] no:dark:data-checked:bg-primary-foreground no:group-data-[size=default]/switch:data-unchecked:translate-x-0 no:group-data-[size=sm]/switch:data-unchecked:translate-x-0 no:dark:data-unchecked:bg-foreground"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
