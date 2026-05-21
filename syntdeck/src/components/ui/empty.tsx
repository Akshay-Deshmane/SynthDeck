import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "no:flex no:w-full no:min-w-0 no:flex-1 no:flex-col no:items-center no:justify-center no:gap-4 no:rounded-xl no:border-dashed no:p-6 no:text-center no:text-balance",
        className
      )}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn("no:flex no:max-w-sm no:flex-col no:items-center no:gap-2", className)}
      {...props}
    />
  )
}

const emptyMediaVariants = cva(
  "no:mb-2 no:flex no:shrink-0 no:items-center no:justify-center no:[&_svg]:pointer-events-none no:[&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "no:bg-transparent",
        icon: "no:flex no:size-8 no:shrink-0 no:items-center no:justify-center no:rounded-lg no:bg-muted no:text-foreground no:[&_svg:not([class*=size-])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function EmptyMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        "no:font-heading no:text-sm no:font-medium no:tracking-tight",
        className
      )}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "no:text-sm/relaxed no:text-muted-foreground no:[&>a]:underline no:[&>a]:underline-offset-4 no:[&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "no:flex no:w-full no:max-w-sm no:min-w-0 no:flex-col no:items-center no:gap-2.5 no:text-sm no:text-balance",
        className
      )}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
}
