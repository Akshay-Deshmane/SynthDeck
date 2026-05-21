"use client"

import * as React from "react"
import { Menubar as MenubarPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

function Menubar({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn(
        "no:flex no:h-8 no:items-center no:gap-0.5 no:rounded-lg no:border no:p-[3px]",
        className
      )}
      {...props}
    />
  )
}

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal data-slot="menubar-portal" {...props} />
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return (
    <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />
  )
}

function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        "no:flex no:items-center no:rounded-sm no:px-1.5 no:py-[2px] no:text-sm no:font-medium no:outline-hidden no:select-none no:hover:bg-muted no:aria-expanded:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function MenubarContent({
  className,
  align = "start",
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content>) {
  return (
    <MenubarPortal>
      <MenubarPrimitive.Content
        data-slot="menubar-content"
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn("no: no: no:z-50 no:min-w-36 no:origin-(--radix-menubar-content-transform-origin) no:overflow-hidden no:rounded-lg no:bg-popover no:p-1 no:text-popover-foreground no:shadow-md no:ring-1 no:ring-foreground/10 no:duration-100 no:data-[side=bottom]:slide-in-from-top-2 no:data-[side=left]:slide-in-from-right-2 no:data-[side=right]:slide-in-from-left-2 no:data-[side=top]:slide-in-from-bottom-2 no:data-open:animate-in no:data-open:fade-in-0 no:data-open:zoom-in-95", className )}
        {...props}
      />
    </MenubarPortal>
  )
}

function MenubarItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "no:group/menubar-item no:relative no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:px-1.5 no:py-1 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:not-data-[variant=destructive]:focus:**:text-accent-foreground no:data-inset:pl-7 no:data-[variant=destructive]:text-destructive no:data-[variant=destructive]:focus:bg-destructive/10 no:data-[variant=destructive]:focus:text-destructive no:dark:data-[variant=destructive]:focus:bg-destructive/20 no:data-disabled:pointer-events-none no:data-disabled:opacity-50 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4 no:data-[variant=destructive]:*:[svg]:text-destructive!",
        className
      )}
      {...props}
    />
  )
}

function MenubarCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      data-inset={inset}
      className={cn(
        "no:relative no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:py-1 no:pr-1.5 no:pl-7 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:focus:**:text-accent-foreground no:data-inset:pl-7 no:data-disabled:pointer-events-none no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="no:pointer-events-none no:absolute no:left-1.5 no:flex no:size-4 no:items-center no:justify-center no:[&_svg:not([class*=size-])]:size-4">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon
          />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  )
}

function MenubarRadioItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioItem> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      data-inset={inset}
      className={cn(
        "no:relative no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:py-1 no:pr-1.5 no:pl-7 no:text-sm no:outline-hidden no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:focus:**:text-accent-foreground no:data-inset:pl-7 no:data-disabled:pointer-events-none no:data-disabled:opacity-50 no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0 no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    >
      <span className="no:pointer-events-none no:absolute no:left-1.5 no:flex no:size-4 no:items-center no:justify-center no:[&_svg:not([class*=size-])]:size-4">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon
          />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  )
}

function MenubarLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      data-inset={inset}
      className={cn(
        "no:px-1.5 no:py-1 no:text-sm no:font-medium no:data-inset:pl-7",
        className
      )}
      {...props}
    />
  )
}

function MenubarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return (
    <MenubarPrimitive.Separator
      data-slot="menubar-separator"
      className={cn("no:-mx-1 no:my-1 no:h-px no:bg-border", className)}
      {...props}
    />
  )
}

function MenubarShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={cn(
        "no:ml-auto no:text-xs no:tracking-widest no:text-muted-foreground no:group-focus/menubar-item:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

function MenubarSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset}
      className={cn(
        "no:flex no:cursor-default no:items-center no:gap-1.5 no:rounded-md no:px-1.5 no:py-1 no:text-sm no:outline-none no:select-none no:focus:bg-accent no:focus:text-accent-foreground no:data-inset:pl-7 no:data-open:bg-accent no:data-open:text-accent-foreground no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="no:ml-auto no:size-4" />
    </MenubarPrimitive.SubTrigger>
  )
}

function MenubarSubContent({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
  return (
    <MenubarPrimitive.SubContent
      data-slot="menubar-sub-content"
      className={cn("no: no: no:z-50 no:min-w-32 no:origin-(--radix-menubar-content-transform-origin) no:overflow-hidden no:rounded-lg no:bg-popover no:p-1 no:text-popover-foreground no:shadow-lg no:ring-1 no:ring-foreground/10 no:duration-100 no:data-[side=bottom]:slide-in-from-top-2 no:data-[side=left]:slide-in-from-right-2 no:data-[side=right]:slide-in-from-left-2 no:data-[side=top]:slide-in-from-bottom-2 no:data-open:animate-in no:data-open:fade-in-0 no:data-open:zoom-in-95 no:data-closed:animate-out no:data-closed:fade-out-0 no:data-closed:zoom-out-95", className )}
      {...props}
    />
  )
}

export {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
}
