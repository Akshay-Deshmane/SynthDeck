"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "no:z-50 no:inline-flex no:w-fit no:max-w-xs no:origin-(--radix-tooltip-content-transform-origin) no:items-center no:gap-1.5 no:rounded-md no:bg-foreground no:px-3 no:py-1.5 no:text-xs no:text-background no:has-data-[slot=kbd]:pr-1.5 no:data-[side=bottom]:slide-in-from-top-2 no:data-[side=left]:slide-in-from-right-2 no:data-[side=right]:slide-in-from-left-2 no:data-[side=top]:slide-in-from-bottom-2 no:**:data-[slot=kbd]:relative no:**:data-[slot=kbd]:isolate no:**:data-[slot=kbd]:z-50 no:**:data-[slot=kbd]:rounded-sm no:data-[state=delayed-open]:animate-in no:data-[state=delayed-open]:fade-in-0 no:data-[state=delayed-open]:zoom-in-95 no:data-open:animate-in no:data-open:fade-in-0 no:data-open:zoom-in-95 no:data-closed:animate-out no:data-closed:fade-out-0 no:data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="no:z-50 no:size-2.5 no:translate-y-[calc(-50%_-_2px)] no:rotate-45 no:rounded-[2px] no:bg-foreground no:fill-foreground" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
