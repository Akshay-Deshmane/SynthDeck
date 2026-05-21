"use client"

import * as React from "react"
import { Separator as SeparatorPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "no:shrink-0 no:bg-border no:data-horizontal:h-px no:data-horizontal:w-full no:data-vertical:w-px no:data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
