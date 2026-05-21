"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PanelLeftIcon } from "lucide-react"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContextProps = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed"

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "no:group/sidebar-wrapper no:flex no:min-h-svh no:w-full no:has-data-[variant=inset]:bg-sidebar",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  dir,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        className={cn(
          "no:flex no:h-full no:w-(--sidebar-width) no:flex-col no:bg-sidebar no:text-sidebar-foreground",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          dir={dir}
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="no:w-(--sidebar-width) no:bg-sidebar no:p-0 no:text-sidebar-foreground no:[&>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="no:sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="no:flex no:h-full no:w-full no:flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div
      className="no:group no:peer no:hidden no:text-sidebar-foreground no:md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "no:relative no:w-(--sidebar-width) no:bg-transparent no:transition-[width] no:duration-200 no:ease-linear",
          "no:group-data-[collapsible=offcanvas]:w-0",
          "no:group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "no:group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "no:group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
        )}
      />
      <div
        data-slot="sidebar-container"
        data-side={side}
        className={cn(
          "no:fixed no:inset-y-0 no:z-10 no:hidden no:h-svh no:w-(--sidebar-width) no:transition-[left,right,width] no:duration-200 no:ease-linear no:data-[side=left]:left-0 no:data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] no:data-[side=right]:right-0 no:data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] no:md:flex",
          // Adjust the padding for floating and inset variants.
          variant === "floating" || variant === "inset"
            ? "no:p-2 no:group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : "no:group-data-[collapsible=icon]:w-(--sidebar-width-icon) no:group-data-[side=left]:border-r no:group-data-[side=right]:border-l",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="no:flex no:size-full no:flex-col no:bg-sidebar no:group-data-[variant=floating]:rounded-lg no:group-data-[variant=floating]:shadow-sm no:group-data-[variant=floating]:ring-1 no:group-data-[variant=floating]:ring-sidebar-border"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      className={cn(className)}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeftIcon />
      <span className="no:sr-only">Toggle Sidebar</span>
    </Button>
  )
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "no:absolute no:inset-y-0 no:z-20 no:hidden no:w-4 no:transition-all no:ease-linear no:group-data-[side=left]:-right-4 no:group-data-[side=right]:left-0 no:after:absolute no:after:inset-y-0 no:after:start-1/2 no:after:w-[2px] no:hover:after:bg-sidebar-border no:sm:flex no:ltr:-translate-x-1/2 no:rtl:-translate-x-1/2",
        "no:in-data-[side=left]:cursor-w-resize no:in-data-[side=right]:cursor-e-resize",
        "no:[[data-side=left][data-state=collapsed]_&]:cursor-e-resize no:[[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "no:group-data-[collapsible=offcanvas]:translate-x-0 no:group-data-[collapsible=offcanvas]:after:left-full no:hover:group-data-[collapsible=offcanvas]:bg-sidebar",
        "no:[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "no:[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "no:relative no:flex no:w-full no:flex-1 no:flex-col no:bg-background no:md:peer-data-[variant=inset]:m-2 no:md:peer-data-[variant=inset]:ml-0 no:md:peer-data-[variant=inset]:rounded-xl no:md:peer-data-[variant=inset]:shadow-sm no:md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("no:h-8 no:w-full no:bg-background no:shadow-none", className)}
      {...props}
    />
  )
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("no:flex no:flex-col no:gap-2 no:p-2", className)}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("no:flex no:flex-col no:gap-2 no:p-2", className)}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("no:mx-2 no:w-auto no:bg-sidebar-border", className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "no:no-scrollbar no:flex no:min-h-0 no:flex-1 no:flex-col no:gap-0 no:overflow-auto no:group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("no:relative no:flex no:w-full no:min-w-0 no:flex-col no:p-2", className)}
      {...props}
    />
  )
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        "no:flex no:h-8 no:shrink-0 no:items-center no:rounded-md no:px-2 no:text-xs no:font-medium no:text-sidebar-foreground/70 no:ring-sidebar-ring no:outline-hidden no:transition-[margin,opacity] no:duration-200 no:ease-linear no:group-data-[collapsible=icon]:-mt-8 no:group-data-[collapsible=icon]:opacity-0 no:focus-visible:ring-2 no:[&>svg]:size-4 no:[&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupAction({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn(
        "no:absolute no:top-3.5 no:right-3 no:flex no:aspect-square no:w-5 no:items-center no:justify-center no:rounded-md no:p-0 no:text-sidebar-foreground no:ring-sidebar-ring no:outline-hidden no:transition-transform no:group-data-[collapsible=icon]:hidden no:after:absolute no:after:-inset-2 no:hover:bg-sidebar-accent no:hover:text-sidebar-accent-foreground no:focus-visible:ring-2 no:md:after:hidden no:[&>svg]:size-4 no:[&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("no:w-full no:text-sm", className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("no:flex no:w-full no:min-w-0 no:flex-col no:gap-0", className)}
      {...props}
    />
  )
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("no:group/menu-item no:relative", className)}
      {...props}
    />
  )
}

const sidebarMenuButtonVariants = cva(
  "no:peer/menu-button no:group/menu-button no:flex no:w-full no:items-center no:gap-2 no:overflow-hidden no:rounded-md no:p-2 no:text-left no:text-sm no:ring-sidebar-ring no:outline-hidden no:transition-[width,height,padding] no:group-has-data-[sidebar=menu-action]/menu-item:pr-8 no:group-data-[collapsible=icon]:size-8! no:group-data-[collapsible=icon]:p-2! no:hover:bg-sidebar-accent no:hover:text-sidebar-accent-foreground no:focus-visible:ring-2 no:active:bg-sidebar-accent no:active:text-sidebar-accent-foreground no:disabled:pointer-events-none no:disabled:opacity-50 no:aria-disabled:pointer-events-none no:aria-disabled:opacity-50 no:data-open:hover:bg-sidebar-accent no:data-open:hover:text-sidebar-accent-foreground no:data-active:bg-sidebar-accent no:data-active:font-medium no:data-active:text-sidebar-accent-foreground no:[&_svg]:size-4 no:[&_svg]:shrink-0 no:[&>span:last-child]:truncate",
  {
    variants: {
      variant: {
        default: "no:hover:bg-sidebar-accent no:hover:text-sidebar-accent-foreground",
        outline:
          "no:bg-background no:shadow-[0_0_0_1px_var(--sidebar-border)] no:hover:bg-sidebar-accent no:hover:text-sidebar-accent-foreground no:hover:shadow-[0_0_0_1px_var(--sidebar-accent)]",
      },
      size: {
        default: "no:h-8 no:text-sm",
        sm: "no:h-7 no:text-xs",
        lg: "no:h-12 no:text-sm no:group-data-[collapsible=icon]:p-0!",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  isActive?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & VariantProps<typeof sidebarMenuButtonVariants>) {
  const Comp = asChild ? Slot.Root : "button"
  const { isMobile, state } = useSidebar()

  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
      {...props}
    />
  )

  if (!tooltip) {
    return button
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent
        side="right"
        align="center"
        hidden={state !== "collapsed" || isMobile}
        {...tooltip}
      />
    </Tooltip>
  )
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  showOnHover?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={cn(
        "no:absolute no:top-1.5 no:right-1 no:flex no:aspect-square no:w-5 no:items-center no:justify-center no:rounded-md no:p-0 no:text-sidebar-foreground no:ring-sidebar-ring no:outline-hidden no:transition-transform no:group-data-[collapsible=icon]:hidden no:peer-hover/menu-button:text-sidebar-accent-foreground no:peer-data-[size=default]/menu-button:top-1.5 no:peer-data-[size=lg]/menu-button:top-2.5 no:peer-data-[size=sm]/menu-button:top-1 no:after:absolute no:after:-inset-2 no:hover:bg-sidebar-accent no:hover:text-sidebar-accent-foreground no:focus-visible:ring-2 no:md:after:hidden no:[&>svg]:size-4 no:[&>svg]:shrink-0",
        showOnHover &&
          "no:group-focus-within/menu-item:opacity-100 no:group-hover/menu-item:opacity-100 no:peer-data-active/menu-button:text-sidebar-accent-foreground no:aria-expanded:opacity-100 no:md:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "no:pointer-events-none no:absolute no:right-1 no:flex no:h-5 no:min-w-5 no:items-center no:justify-center no:rounded-md no:px-1 no:text-xs no:font-medium no:text-sidebar-foreground no:tabular-nums no:select-none no:group-data-[collapsible=icon]:hidden no:peer-hover/menu-button:text-sidebar-accent-foreground no:peer-data-[size=default]/menu-button:top-1.5 no:peer-data-[size=lg]/menu-button:top-2.5 no:peer-data-[size=sm]/menu-button:top-1 no:peer-data-active/menu-button:text-sidebar-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean
}) {
  // Random width between 50 to 90%.
  const [width] = React.useState(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  })

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("no:flex no:h-8 no:items-center no:gap-2 no:rounded-md no:px-2", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="no:size-4 no:rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="no:h-4 no:max-w-(--skeleton-width) no:flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "no:mx-3.5 no:flex no:min-w-0 no:translate-x-px no:flex-col no:gap-1 no:border-l no:border-sidebar-border no:px-2.5 no:py-0.5 no:group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("no:group/menu-sub-item no:relative", className)}
      {...props}
    />
  )
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
  size?: "sm" | "md"
  isActive?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "no:flex no:h-7 no:min-w-0 no:-translate-x-px no:items-center no:gap-2 no:overflow-hidden no:rounded-md no:px-2 no:text-sidebar-foreground no:ring-sidebar-ring no:outline-hidden no:group-data-[collapsible=icon]:hidden no:hover:bg-sidebar-accent no:hover:text-sidebar-accent-foreground no:focus-visible:ring-2 no:active:bg-sidebar-accent no:active:text-sidebar-accent-foreground no:disabled:pointer-events-none no:disabled:opacity-50 no:aria-disabled:pointer-events-none no:aria-disabled:opacity-50 no:data-[size=md]:text-sm no:data-[size=sm]:text-xs no:data-active:bg-sidebar-accent no:data-active:text-sidebar-accent-foreground no:[&>span:last-child]:truncate no:[&>svg]:size-4 no:[&>svg]:shrink-0 no:[&>svg]:text-sidebar-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
