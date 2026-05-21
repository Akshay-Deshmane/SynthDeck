"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { ChevronRightIcon, CheckIcon } from "lucide-react"

function ContextMenu({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Root>) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuTrigger({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Trigger>) {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      className={cn("no:select-none", className)}
      {...props}
    />
  )
}

function ContextMenuGroup({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Group>) {
  return (
    <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
  )
}

function ContextMenuPortal({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Portal>) {
  return (
    <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
  )
}

function ContextMenuSub({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Sub>) {
  return <ContextMenuPrimitive.Sub data-slot="context-menu-sub" {...props} />
}

function ContextMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>) {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  )
}

function ContextMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
}) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        className={cn("no: no: no:z-50 no:max-h-(--radix-context-menu-content-available-height) no:min-w-36 no:origin-(--radix-context-menu-content-transform-origin) no:overflow-x-hidden no:overflow-y-auto no:rounded-lg no:bg-popover no:p-1 no:text-popover-foreground no:shadow-md no:ring-1 no:ring-foreground/10 no:duration-100 no:data-[side=bottom]:slide-in-from-top-2 no:data-[side=left]:slide-in-from-right-2 no:data-[side=right]:slide-in-from-left-2 no:data-[side=top]:slide-in-from-bottom-2 no:data-open:animate-in no:data-open:fade-in-0 no:data-open:zoom-in-95 no:data-closed:animate-out no:data-closed:fade-out-0 no:data-closed:zoom-out-95", className )}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "no:group/context-menu-item no:relative no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:px-1.5 no:py-1 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:data-inset:pl-7 no:data-[variant=destructive]:text-destructive no:data-[variant=destructive]:focus:bg-destructive/10 no:data-[variant=destructive]:focus:text-destructive no:dark:data-[variant=destructive]:focus:bg-destructive/20 no:data-disabled:pointer-events-none no:data-disabled:opacity-50 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4 no:focus:*:[svg]:text-accent-foreground no:data-[variant=destructive]:*:[svg]:text-destructive",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.SubTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:px-1.5 no:py-1 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:data-inset:pl-7 no:data-open:bg-accent no:data-open:text-accent-foreground no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="no:ml-auto" />
    </ContextMenuPrimitive.SubTrigger>
  )
}

function ContextMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubContent>) {
  return (
    <ContextMenuPrimitive.SubContent
      data-slot="context-menu-sub-content"
      className={cn("no: no: no:z-50 no:min-w-32 no:origin-(--radix-context-menu-content-transform-origin) no:overflow-hidden no:rounded-lg no:border no:bg-popover no:p-1 no:text-popover-foreground no:shadow-lg no:duration-100 no:data-[side=bottom]:slide-in-from-top-2 no:data-[side=left]:slide-in-from-right-2 no:data-[side=right]:slide-in-from-left-2 no:data-[side=top]:slide-in-from-bottom-2 no:data-open:animate-in no:data-open:fade-in-0 no:data-open:zoom-in-95 no:data-closed:animate-out no:data-closed:fade-out-0 no:data-closed:zoom-out-95", className )}
      {...props}
    />
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      data-inset={inset}
      className={cn(
        "no:relative no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:py-1 no:pr-8 no:pl-1.5 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:data-inset:pl-7 no:data-disabled:pointer-events-none no:data-disabled:opacity-50 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="no:pointer-events-none no:absolute no:right-2">
        <ContextMenuPrimitive.ItemIndicator>
          <CheckIcon
          />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioItem> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      data-inset={inset}
      className={cn(
        "no:relative no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:py-1 no:pr-8 no:pl-1.5 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:data-inset:pl-7 no:data-disabled:pointer-events-none no:data-disabled:opacity-50 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    >
      <span className="no:pointer-events-none no:absolute no:right-2">
        <ContextMenuPrimitive.ItemIndicator>
          <CheckIcon
          />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.Label
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn(
        "no:px-1.5 no:py-1 no:text-xs no:font-medium no:text-muted-foreground no:data-inset:pl-7",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Separator>) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn("no:-mx-1 no:my-1 no:h-px no:bg-border", className)}
      {...props}
    />
  )
}

function ContextMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        "no:ml-auto no:text-xs no:tracking-widest no:text-muted-foreground no:group-focus/context-menu-item:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
}
