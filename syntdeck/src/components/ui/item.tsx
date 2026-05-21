import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(
        "no:group/item-group no:flex no:w-full no:flex-col no:gap-4 no:has-data-[size=sm]:gap-2.5 no:has-data-[size=xs]:gap-2",
        className
      )}
      {...props}
    />
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("no:my-2", className)}
      {...props}
    />
  )
}

const itemVariants = cva(
  "no:group/item no:flex no:w-full no:flex-wrap no:items-center no:rounded-lg no:border no:text-sm no:transition-colors no:duration-100 no:outline-none no:focus-visible:border-ring no:focus-visible:ring-[3px] no:focus-visible:ring-ring/50 no:[a]:transition-colors no:[a]:hover:bg-muted",
  {
    variants: {
      variant: {
        default: "no:border-transparent",
        outline: "no:border-border",
        muted: "no:border-transparent no:bg-muted/50",
      },
      size: {
        default: "no:gap-2.5 no:px-3 no:py-2.5",
        sm: "no:gap-2.5 no:px-3 no:py-2.5",
        xs: "no:gap-2 no:px-2.5 no:py-2 no:in-data-[slot=dropdown-menu-content]:p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Item({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={cn(itemVariants({ variant, size, className }))}
      {...props}
    />
  )
}

const itemMediaVariants = cva(
  "no:flex no:shrink-0 no:items-center no:justify-center no:gap-2 no:group-has-data-[slot=item-description]/item:translate-y-0.5 no:group-has-data-[slot=item-description]/item:self-start no:[&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "no:bg-transparent",
        icon: "no:[&_svg:not([class*=size-])]:size-4",
        image:
          "no:size-10 no:overflow-hidden no:rounded-sm no:group-data-[size=sm]/item:size-8 no:group-data-[size=xs]/item:size-6 no:[&_img]:size-full no:[&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function ItemMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "no:flex no:flex-1 no:flex-col no:gap-1 no:group-data-[size=xs]/item:gap-0 no:[&+[data-slot=item-content]]:flex-none",
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "no:line-clamp-1 no:flex no:w-fit no:items-center no:gap-2 no:text-sm no:leading-snug no:font-medium no:underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "no:line-clamp-2 no:text-left no:text-sm no:leading-normal no:font-normal no:text-muted-foreground no:group-data-[size=xs]/item:text-xs no:[&>a]:underline no:[&>a]:underline-offset-4 no:[&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("no:flex no:items-center no:gap-2", className)}
      {...props}
    />
  )
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        "no:flex no:basis-full no:items-center no:justify-between no:gap-2",
        className
      )}
      {...props}
    />
  )
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "no:flex no:basis-full no:items-center no:justify-between no:gap-2",
        className
      )}
      {...props}
    />
  )
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
}
