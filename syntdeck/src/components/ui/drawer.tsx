"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "vaul"

import { cn } from "@/lib/utils"

function Drawer({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  return <DrawerPrimitive.Root data-slot="drawer" {...props} />
}

function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
}

function DrawerClose({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn(
        "no:fixed no:inset-0 no:z-50 no:bg-black/10 no:supports-backdrop-filter:backdrop-blur-xs no:data-open:animate-in no:data-open:fade-in-0 no:data-closed:animate-out no:data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  return (
    <DrawerPortal data-slot="drawer-portal">
      <DrawerOverlay />
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        className={cn(
          "no:group/drawer-content no:fixed no:z-50 no:flex no:h-auto no:flex-col no:bg-popover no:text-sm no:text-popover-foreground no:data-[vaul-drawer-direction=bottom]:inset-x-0 no:data-[vaul-drawer-direction=bottom]:bottom-0 no:data-[vaul-drawer-direction=bottom]:mt-24 no:data-[vaul-drawer-direction=bottom]:max-h-[80vh] no:data-[vaul-drawer-direction=bottom]:rounded-t-xl no:data-[vaul-drawer-direction=bottom]:border-t no:data-[vaul-drawer-direction=left]:inset-y-0 no:data-[vaul-drawer-direction=left]:left-0 no:data-[vaul-drawer-direction=left]:w-3/4 no:data-[vaul-drawer-direction=left]:rounded-r-xl no:data-[vaul-drawer-direction=left]:border-r no:data-[vaul-drawer-direction=right]:inset-y-0 no:data-[vaul-drawer-direction=right]:right-0 no:data-[vaul-drawer-direction=right]:w-3/4 no:data-[vaul-drawer-direction=right]:rounded-l-xl no:data-[vaul-drawer-direction=right]:border-l no:data-[vaul-drawer-direction=top]:inset-x-0 no:data-[vaul-drawer-direction=top]:top-0 no:data-[vaul-drawer-direction=top]:mb-24 no:data-[vaul-drawer-direction=top]:max-h-[80vh] no:data-[vaul-drawer-direction=top]:rounded-b-xl no:data-[vaul-drawer-direction=top]:border-b no:data-[vaul-drawer-direction=left]:sm:max-w-sm no:data-[vaul-drawer-direction=right]:sm:max-w-sm",
          className
        )}
        {...props}
      >
        <div className="no:mx-auto no:mt-4 no:hidden no:h-1 no:w-[100px] no:shrink-0 no:rounded-full no:bg-muted no:group-data-[vaul-drawer-direction=bottom]/drawer-content:block" />
        {children}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "no:flex no:flex-col no:gap-0.5 no:p-4 no:group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center no:group-data-[vaul-drawer-direction=top]/drawer-content:text-center no:md:gap-0.5 no:md:text-left",
        className
      )}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("no:mt-auto no:flex no:flex-col no:gap-2 no:p-4", className)}
      {...props}
    />
  )
}

function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        "no:font-heading no:text-base no:font-medium no:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("no:text-sm no:text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}
