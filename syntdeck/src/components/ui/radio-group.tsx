"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("no:grid no:w-full no:gap-2", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "no:group/radio-group-item no:peer no:relative no:flex no:aspect-square no:size-4 no:shrink-0 no:rounded-full no:border no:border-input no:outline-none no:after:absolute no:after:-inset-x-3 no:after:-inset-y-2 no:focus-visible:border-ring no:focus-visible:ring-3 no:focus-visible:ring-ring/50 no:disabled:cursor-not-allowed no:disabled:opacity-50 no:aria-invalid:border-destructive no:aria-invalid:ring-3 no:aria-invalid:ring-destructive/20 no:aria-invalid:aria-checked:border-primary no:dark:bg-input/30 no:dark:aria-invalid:border-destructive/50 no:dark:aria-invalid:ring-destructive/40 no:data-checked:border-primary no:data-checked:bg-primary no:data-checked:text-primary-foreground no:dark:data-checked:bg-primary",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="no:flex no:size-4 no:items-center no:justify-center"
      >
        <span className="no:absolute no:top-1/2 no:left-1/2 no:size-2 no:-translate-x-1/2 no:-translate-y-1/2 no:rounded-full no:bg-primary-foreground" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
