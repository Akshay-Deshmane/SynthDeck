"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "no:group/input-group no:relative no:flex no:h-8 no:w-full no:min-w-0 no:items-center no:rounded-lg no:border no:border-input no:transition-colors no:outline-none no:in-data-[slot=combobox-content]:focus-within:border-inherit no:in-data-[slot=combobox-content]:focus-within:ring-0 no:has-disabled:bg-input/50 no:has-disabled:opacity-50 no:has-[[data-slot=input-group-control]:focus-visible]:border-ring no:has-[[data-slot=input-group-control]:focus-visible]:ring-3 no:has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 no:has-[[data-slot][aria-invalid=true]]:border-destructive no:has-[[data-slot][aria-invalid=true]]:ring-3 no:has-[[data-slot][aria-invalid=true]]:ring-destructive/20 no:has-[>[data-align=block-end]]:h-auto no:has-[>[data-align=block-end]]:flex-col no:has-[>[data-align=block-start]]:h-auto no:has-[>[data-align=block-start]]:flex-col no:has-[>textarea]:h-auto no:dark:bg-input/30 no:dark:has-disabled:bg-input/80 no:dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 no:has-[>[data-align=block-end]]:[&>input]:pt-3 no:has-[>[data-align=block-start]]:[&>input]:pb-3 no:has-[>[data-align=inline-end]]:[&>input]:pr-1.5 no:has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "no:flex no:h-auto no:cursor-text no:items-center no:justify-center no:gap-2 no:py-1.5 no:text-sm no:font-medium no:text-muted-foreground no:select-none no:group-data-[disabled=true]/input-group:opacity-50 no:[&>kbd]:rounded-[calc(var(--radius)-5px)] no:[&>svg:not([class*=size-])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "no:order-first no:pl-2 no:has-[>button]:ml-[-0.3rem] no:has-[>kbd]:ml-[-0.15rem]",
        "inline-end":
          "no:order-last no:pr-2 no:has-[>button]:mr-[-0.3rem] no:has-[>kbd]:mr-[-0.15rem]",
        "block-start":
          "no:order-first no:w-full no:justify-start no:px-2.5 no:pt-2 no:group-has-[>input]/input-group:pt-2 no:[.border-b]:pb-2",
        "block-end":
          "no:order-last no:w-full no:justify-start no:px-2.5 no:pb-2 no:group-has-[>input]/input-group:pb-2 no:[.border-t]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus()
      }}
      {...props}
    />
  )
}

const inputGroupButtonVariants = cva(
  "no:flex no:items-center no:gap-2 no:text-sm no:shadow-none",
  {
    variants: {
      size: {
        xs: "no:h-6 no:gap-1 no:rounded-[calc(var(--radius)-3px)] no:px-1.5 no:[&>svg:not([class*=size-])]:size-3.5",
        sm: "no:",
        "icon-xs":
          "no:size-6 no:rounded-[calc(var(--radius)-3px)] no:p-0 no:has-[>svg]:p-0",
        "icon-sm": "no:size-8 no:p-0 no:has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
)

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> &
  VariantProps<typeof inputGroupButtonVariants>) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "no:flex no:items-center no:gap-2 no:text-sm no:text-muted-foreground no:[&_svg]:pointer-events-none no:[&_svg:not([class*=size-])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "no:flex-1 no:rounded-none no:border-0 no:bg-transparent no:shadow-none no:ring-0 no:focus-visible:ring-0 no:disabled:bg-transparent no:aria-invalid:ring-0 no:dark:bg-transparent no:dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "no:flex-1 no:resize-none no:rounded-none no:border-0 no:bg-transparent no:py-2 no:shadow-none no:ring-0 no:focus-visible:ring-0 no:disabled:bg-transparent no:aria-invalid:ring-0 no:dark:bg-transparent no:dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
