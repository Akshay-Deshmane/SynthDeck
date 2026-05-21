import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

const buttonGroupVariants = cva(
  "no:group/button-group no:flex no:w-fit no:items-stretch no:*:focus-visible:relative no:*:focus-visible:z-10 no:has-[>[data-slot=button-group]]:gap-2 no:has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg no:[&>[data-slot=select-trigger]:not([class*=w-])]:w-fit no:[&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          "no:[&>*:not(:first-child)]:rounded-l-none no:[&>*:not(:first-child)]:border-l-0 no:[&>*:not(:last-child)]:rounded-r-none no:[&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg!",
        vertical:
          "no:flex-col no:[&>*:not(:first-child)]:rounded-t-none no:[&>*:not(:first-child)]:border-t-0 no:[&>*:not(:last-child)]:rounded-b-none no:[&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg!",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

function ButtonGroupText({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      className={cn(
        "no:flex no:items-center no:gap-2 no:rounded-lg no:border no:bg-muted no:px-2.5 no:text-sm no:font-medium no:[&_svg]:pointer-events-none no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "no:relative no:self-stretch no:bg-input no:data-horizontal:mx-px no:data-horizontal:w-auto no:data-vertical:my-px no:data-vertical:h-auto",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
