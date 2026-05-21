"use client"

import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}

function DropdownMenuContent({
  className,
  align = "start",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        align={align}
        className={cn("no: no: no:z-50 no:max-h-(--radix-dropdown-menu-content-available-height) no:w-(--radix-dropdown-menu-trigger-width) no:min-w-32 no:origin-(--radix-dropdown-menu-content-transform-origin) no:overflow-x-hidden no:overflow-y-auto no:rounded-lg no:bg-popover no:p-1 no:text-popover-foreground no:shadow-md no:ring-1 no:ring-foreground/10 no:duration-100 no:data-[side=bottom]:slide-in-from-top-2 no:data-[side=left]:slide-in-from-right-2 no:data-[side=right]:slide-in-from-left-2 no:data-[side=top]:slide-in-from-bottom-2 no:data-[state=closed]:overflow-hidden no:data-open:animate-in no:data-open:fade-in-0 no:data-open:zoom-in-95 no:data-closed:animate-out no:data-closed:fade-out-0 no:data-closed:zoom-out-95", className )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "no:group/dropdown-menu-item no:relative no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:px-1.5 no:py-1 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:not-data-[variant=destructive]:focus:**:text-accent-foreground no:data-inset:pl-7 no:data-[variant=destructive]:text-destructive no:data-[variant=destructive]:focus:bg-destructive/10 no:data-[variant=destructive]:focus:text-destructive no:dark:data-[variant=destructive]:focus:bg-destructive/20 no:data-disabled:pointer-events-none no:data-disabled:opacity-50 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4 no:data-[variant=destructive]:*:[svg]:text-destructive",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(
        "no:relative no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:py-1 no:pr-8 no:pl-1.5 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:focus:**:text-accent-foreground no:data-inset:pl-7 no:data-disabled:pointer-events-none no:data-disabled:opacity-50 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span
        className="no:pointer-events-none no:absolute no:right-2 no:flex no:items-center no:justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon
          />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(
        "no:relative no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:py-1 no:pr-8 no:pl-1.5 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:focus:**:text-accent-foreground no:data-inset:pl-7 no:data-disabled:pointer-events-none no:data-disabled:opacity-50 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    >
      <span
        className="no:pointer-events-none no:absolute no:right-2 no:flex no:items-center no:justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon
          />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "no:px-1.5 no:py-1 no:text-xs no:font-medium no:text-muted-foreground no:data-inset:pl-7",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("no:-mx-1 no:my-1 no:h-px no:bg-border", className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "no:ml-auto no:text-xs no:tracking-widest no:text-muted-foreground no:group-focus/dropdown-menu-item:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:px-1.5 no:py-1 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:not-data-[variant=destructive]:focus:**:text-accent-foreground no:data-inset:pl-7 no:data-open:bg-accent no:data-open:text-accent-foreground no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="no:ml-auto" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn("no: no: no:z-50 no:min-w-[96px] no:origin-(--radix-dropdown-menu-content-transform-origin) no:overflow-hidden no:rounded-lg no:bg-popover no:p-1 no:text-popover-foreground no:shadow-lg no:ring-1 no:ring-foreground/10 no:duration-100 no:data-[side=bottom]:slide-in-from-top-2 no:data-[side=left]:slide-in-from-right-2 no:data-[side=right]:slide-in-from-left-2 no:data-[side=top]:slide-in-from-bottom-2 no:data-open:animate-in no:data-open:fade-in-0 no:data-open:zoom-in-95 no:data-closed:animate-out no:data-closed:fade-out-0 no:data-closed:zoom-out-95", className )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
