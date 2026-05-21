"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "no:fixed no:inset-0 no:z-50 no:bg-black/10 no:duration-100 no:supports-backdrop-filter:backdrop-blur-xs no:data-open:animate-in no:data-open:fade-in-0 no:data-closed:animate-out no:data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "no:fixed no:z-50 no:flex no:flex-col no:gap-4 no:bg-popover no:bg-clip-padding no:text-sm no:text-popover-foreground no:shadow-lg no:transition no:duration-200 no:ease-in-out no:data-[side=bottom]:inset-x-0 no:data-[side=bottom]:bottom-0 no:data-[side=bottom]:h-auto no:data-[side=bottom]:border-t no:data-[side=left]:inset-y-0 no:data-[side=left]:left-0 no:data-[side=left]:h-full no:data-[side=left]:w-3/4 no:data-[side=left]:border-r no:data-[side=right]:inset-y-0 no:data-[side=right]:right-0 no:data-[side=right]:h-full no:data-[side=right]:w-3/4 no:data-[side=right]:border-l no:data-[side=top]:inset-x-0 no:data-[side=top]:top-0 no:data-[side=top]:h-auto no:data-[side=top]:border-b no:data-[side=left]:sm:max-w-sm no:data-[side=right]:sm:max-w-sm no:data-open:animate-in no:data-open:fade-in-0 no:data-[side=bottom]:data-open:slide-in-from-bottom-10 no:data-[side=left]:data-open:slide-in-from-left-10 no:data-[side=right]:data-open:slide-in-from-right-10 no:data-[side=top]:data-open:slide-in-from-top-10 no:data-closed:animate-out no:data-closed:fade-out-0 no:data-[side=bottom]:data-closed:slide-out-to-bottom-10 no:data-[side=left]:data-closed:slide-out-to-left-10 no:data-[side=right]:data-closed:slide-out-to-right-10 no:data-[side=top]:data-closed:slide-out-to-top-10",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close data-slot="sheet-close" asChild>
            <Button
              variant="ghost"
              className="no:absolute no:top-3 no:right-3"
              size="icon-sm"
            >
              <XIcon
              />
              <span className="no:sr-only">Close</span>
            </Button>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("no:flex no:flex-col no:gap-0.5 no:p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("no:mt-auto no:flex no:flex-col no:gap-2 no:p-4", className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "no:font-heading no:text-base no:font-medium no:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("no:text-sm no:text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
