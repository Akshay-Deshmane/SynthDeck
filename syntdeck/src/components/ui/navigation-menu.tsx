import * as React from "react"
import { cva } from "class-variance-authority"
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { ChevronDownIcon } from "lucide-react"

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn(
        "no:group/navigation-menu no:relative no:flex no:max-w-max no:flex-1 no:items-center no:justify-center",
        className
      )}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "no:group no:flex no:flex-1 no:list-none no:items-center no:justify-center no:gap-0",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("no:relative", className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "no:group/navigation-menu-trigger no:inline-flex no:h-9 no:w-max no:items-center no:justify-center no:rounded-lg no:px-2.5 no:py-1.5 no:text-sm no:font-medium no:transition-all no:outline-none no:hover:bg-muted no:focus:bg-muted no:focus-visible:ring-3 no:focus-visible:ring-ring/50 no:focus-visible:outline-1 no:disabled:pointer-events-none no:disabled:opacity-50 no:data-popup-open:bg-muted/50 no:data-popup-open:hover:bg-muted no:data-open:bg-muted/50 no:data-open:hover:bg-muted no:data-open:focus:bg-muted"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "no:group", className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon className="no:relative no:top-px no:ml-1 no:size-3 no:transition no:duration-300 no:group-data-popup-open/navigation-menu-trigger:rotate-180 no:group-data-open/navigation-menu-trigger:rotate-180" aria-hidden="true" />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "no:top-0 no:left-0 no:w-full no:p-1 no:ease-[cubic-bezier(0.22,1,0.36,1)] no:group-data-[viewport=false]/navigation-menu:top-full no:group-data-[viewport=false]/navigation-menu:mt-1.5 no:group-data-[viewport=false]/navigation-menu:overflow-hidden no:group-data-[viewport=false]/navigation-menu:rounded-lg no:group-data-[viewport=false]/navigation-menu:bg-popover no:group-data-[viewport=false]/navigation-menu:text-popover-foreground no:group-data-[viewport=false]/navigation-menu:shadow no:group-data-[viewport=false]/navigation-menu:ring-1 no:group-data-[viewport=false]/navigation-menu:ring-foreground/10 no:group-data-[viewport=false]/navigation-menu:duration-300 no:data-[motion=from-end]:slide-in-from-right-52 no:data-[motion=from-start]:slide-in-from-left-52 no:data-[motion=to-end]:slide-out-to-right-52 no:data-[motion=to-start]:slide-out-to-left-52 no:data-[motion^=from-]:animate-in no:data-[motion^=from-]:fade-in no:data-[motion^=to-]:animate-out no:data-[motion^=to-]:fade-out no:**:data-[slot=navigation-menu-link]:focus:ring-0 no:**:data-[slot=navigation-menu-link]:focus:outline-none no:md:absolute no:md:w-auto no:group-data-[viewport=false]/navigation-menu:data-open:animate-in no:group-data-[viewport=false]/navigation-menu:data-open:fade-in-0 no:group-data-[viewport=false]/navigation-menu:data-open:zoom-in-95 no:group-data-[viewport=false]/navigation-menu:data-closed:animate-out no:group-data-[viewport=false]/navigation-menu:data-closed:fade-out-0 no:group-data-[viewport=false]/navigation-menu:data-closed:zoom-out-95",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div
      className={cn(
        "no:absolute no:top-full no:left-0 no:isolate no:z-50 no:flex no:justify-center"
      )}
    >
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "no:origin-top-center no:relative no:mt-1.5 no:h-(--radix-navigation-menu-viewport-height) no:w-full no:overflow-hidden no:rounded-lg no:bg-popover no:text-popover-foreground no:shadow no:ring-1 no:ring-foreground/10 no:duration-100 no:md:w-(--radix-navigation-menu-viewport-width) no:data-open:animate-in no:data-open:zoom-in-90 no:data-closed:animate-out no:data-closed:zoom-out-90",
          className
        )}
        {...props}
      />
    </div>
  )
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "no:flex no:items-center no:gap-2 no:rounded-lg no:p-2 no:text-sm no:transition-all no:outline-none no:hover:bg-muted no:focus:bg-muted no:focus-visible:ring-3 no:focus-visible:ring-ring/50 no:focus-visible:outline-1 no:in-data-[slot=navigation-menu-content]:rounded-md no:data-active:bg-muted/50 no:data-active:hover:bg-muted no:data-active:focus:bg-muted no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn(
        "no:top-full no:z-1 no:flex no:h-1.5 no:items-end no:justify-center no:overflow-hidden no:data-[state=hidden]:animate-out no:data-[state=hidden]:fade-out no:data-[state=visible]:animate-in no:data-[state=visible]:fade-in",
        className
      )}
      {...props}
    >
      <div className="no:relative no:top-[60%] no:h-2 no:w-2 no:rotate-45 no:rounded-tl-sm no:bg-border no:shadow-md" />
    </NavigationMenuPrimitive.Indicator>
  )
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}
