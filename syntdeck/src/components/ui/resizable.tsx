"use client"

import * as ResizablePrimitive from "react-resizable-panels"

import { cn } from "@/lib/utils"

function ResizablePanelGroup({
  className,
  ...props
}: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      className={cn(
        "no:flex no:h-full no:w-full no:aria-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
}

function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean
}) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(
        "no:relative no:flex no:w-px no:items-center no:justify-center no:bg-border no:ring-offset-background no:after:absolute no:after:inset-y-0 no:after:left-1/2 no:after:w-1 no:after:-translate-x-1/2 no:focus-visible:ring-1 no:focus-visible:ring-ring no:focus-visible:outline-hidden no:aria-[orientation=horizontal]:h-px no:aria-[orientation=horizontal]:w-full no:aria-[orientation=horizontal]:after:left-0 no:aria-[orientation=horizontal]:after:h-1 no:aria-[orientation=horizontal]:after:w-full no:aria-[orientation=horizontal]:after:translate-x-0 no:aria-[orientation=horizontal]:after:-translate-y-1/2 no:[&[aria-orientation=horizontal]>div]:rotate-90",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="no:z-10 no:flex no:h-6 no:w-1 no:shrink-0 no:rounded-lg no:bg-border" />
      )}
    </ResizablePrimitive.Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
