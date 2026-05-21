import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "no:group/alert no:relative no:grid no:w-full no:gap-0.5 no:rounded-lg no:border no:px-2.5 no:py-2 no:text-left no:text-sm no:has-data-[slot=alert-action]:relative no:has-data-[slot=alert-action]:pr-18 no:has-[>svg]:grid-cols-[auto_1fr] no:has-[>svg]:gap-x-2 no:*:[svg]:row-span-2 no:*:[svg]:translate-y-0.5 no:*:[svg]:text-current no:*:[svg:not([class*=size-])]:size-4",
  {
    variants: {
      variant: {
        default: "no:bg-card no:text-card-foreground",
        destructive:
          "no:bg-card no:text-destructive no:*:data-[slot=alert-description]:text-destructive/90 no:*:[svg]:text-current",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "no:font-medium no:group-has-[>svg]/alert:col-start-2 no:[&_a]:underline no:[&_a]:underline-offset-3 no:[&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "no:text-sm no:text-balance no:text-muted-foreground no:md:text-pretty no:[&_a]:underline no:[&_a]:underline-offset-3 no:[&_a]:hover:text-foreground no:[&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("no:absolute no:top-2 no:right-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
