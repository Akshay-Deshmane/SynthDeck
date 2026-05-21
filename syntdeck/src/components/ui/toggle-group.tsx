"use client"

import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "no:group/toggle-group no:flex no:w-fit no:flex-row no:items-center no:gap-[--spacing(var(--gap))] no:rounded-lg no:data-[size=sm]:rounded-[min(var(--radius-md),10px)] no:data-vertical:flex-col no:data-vertical:items-stretch",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        "no:shrink-0 no:group-data-[spacing=0]/toggle-group:rounded-none no:group-data-[spacing=0]/toggle-group:px-2 no:focus:z-10 no:focus-visible:z-10 no:group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-1.5 no:group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-1.5 no:group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-lg no:group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-lg no:group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-lg no:group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-lg no:group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 no:group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 no:group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l no:group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }
