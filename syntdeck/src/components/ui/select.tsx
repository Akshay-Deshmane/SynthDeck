"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react"

function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroup({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("no:scroll-my-1 no:p-1", className)}
      {...props}
    />
  )
}

function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "no:flex no:w-fit no:items-center no:justify-between no:gap-1.5 no:rounded-lg no:border no:border-input no:bg-transparent no:py-2 no:pr-2 no:pl-2.5 no:text-sm no:whitespace-nowrap no:transition-colors no:outline-none no:select-none no:focus-visible:border-ring no:focus-visible:ring-3 no:focus-visible:ring-ring/50 no:disabled:cursor-not-allowed no:disabled:opacity-50 no:aria-invalid:border-destructive no:aria-invalid:ring-3 no:aria-invalid:ring-destructive/20 no:data-placeholder:text-muted-foreground no:data-[size=default]:h-8 no:data-[size=sm]:h-7 no:data-[size=sm]:rounded-[min(var(--radius-md),10px)] no:*:data-[slot=select-value]:line-clamp-1 no:*:data-[slot=select-value]:flex no:*:data-[slot=select-value]:items-center no:*:data-[slot=select-value]:gap-1.5 no:dark:bg-input/30 no:dark:hover:bg-input/50 no:dark:aria-invalid:border-destructive/50 no:dark:aria-invalid:ring-destructive/40 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="no:pointer-events-none no:size-4 no:text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        className={cn("no: no: no:relative no:z-50 no:max-h-(--radix-select-content-available-height) no:min-w-36 no:origin-(--radix-select-content-transform-origin) no:overflow-x-hidden no:overflow-y-auto no:rounded-lg no:bg-popover no:text-popover-foreground no:shadow-md no:ring-1 no:ring-foreground/10 no:duration-100 no:data-[align-trigger=true]:animate-none no:data-[side=bottom]:slide-in-from-top-2 no:data-[side=left]:slide-in-from-right-2 no:data-[side=right]:slide-in-from-left-2 no:data-[side=top]:slide-in-from-bottom-2 no:data-open:animate-in no:data-open:fade-in-0 no:data-open:zoom-in-95 no:data-closed:animate-out no:data-closed:fade-out-0 no:data-closed:zoom-out-95", position ==="popper"&&"no:data-[side=bottom]:translate-y-1 no:data-[side=left]:-translate-x-1 no:data-[side=right]:translate-x-1 no:data-[side=top]:-translate-y-1", className )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          data-position={position}
          className={cn(
            "no:data-[position=popper]:h-(--radix-select-trigger-height) no:data-[position=popper]:w-full no:data-[position=popper]:min-w-(--radix-select-trigger-width)",
            position === "popper" && "no:"
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("no:px-1.5 no:py-1 no:text-xs no:text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "no:relative no:flex no:w-full no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:py-1 no:pr-8 no:pl-1.5 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:not-data-[variant=destructive]:focus:**:text-accent-foreground no:data-disabled:pointer-events-none no:data-disabled:opacity-50 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4 no:*:[span]:last:flex no:*:[span]:last:items-center no:*:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <span className="no:pointer-events-none no:absolute no:right-2 no:flex no:size-4 no:items-center no:justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="no:pointer-events-none" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("no:pointer-events-none no:-mx-1 no:my-1 no:h-px no:bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "no:z-10 no:flex no:cursor-default no:items-center no:justify-center no:bg-popover no:py-1 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon
      />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "no:z-10 no:flex no:cursor-default no:items-center no:justify-center no:bg-popover no:py-1 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon
      />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
