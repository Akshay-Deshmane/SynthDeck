"use client"

import { useMemo } from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "no:flex no:flex-col no:gap-4 no:has-[>[data-slot=checkbox-group]]:gap-3 no:has-[>[data-slot=radio-group]]:gap-3",
        className
      )}
      {...props}
    />
  )
}

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "no:mb-1.5 no:font-medium no:data-[variant=label]:text-sm no:data-[variant=legend]:text-base",
        className
      )}
      {...props}
    />
  )
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "no:group/field-group no:@container/field-group no:flex no:w-full no:flex-col no:gap-5 no:data-[slot=checkbox-group]:gap-3 no:*:data-[slot=field-group]:gap-4",
        className
      )}
      {...props}
    />
  )
}

const fieldVariants = cva(
  "no:group/field no:flex no:w-full no:gap-2 no:data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "no:flex-col no:*:w-full no:[&>.sr-only]:w-auto",
        horizontal:
          "no:flex-row no:items-center no:has-[>[data-slot=field-content]]:items-start no:*:data-[slot=field-label]:flex-auto no:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        responsive:
          "no:flex-col no:*:w-full no:@md/field-group:flex-row no:@md/field-group:items-center no:@md/field-group:*:w-auto no:@md/field-group:has-[>[data-slot=field-content]]:items-start no:@md/field-group:*:data-[slot=field-label]:flex-auto no:[&>.sr-only]:w-auto no:@md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  }
)

function Field({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  )
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        "no:group/field-content no:flex no:flex-1 no:flex-col no:gap-0.5 no:leading-snug",
        className
      )}
      {...props}
    />
  )
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "no:group/field-label no:peer/field-label no:flex no:w-fit no:gap-2 no:leading-snug no:group-data-[disabled=true]/field:opacity-50 no:has-data-checked:border-primary/30 no:has-data-checked:bg-primary/5 no:has-[>[data-slot=field]]:rounded-lg no:has-[>[data-slot=field]]:border no:*:data-[slot=field]:p-2.5 no:dark:has-data-checked:border-primary/20 no:dark:has-data-checked:bg-primary/10",
        "no:has-[>[data-slot=field]]:w-full no:has-[>[data-slot=field]]:flex-col",
        className
      )}
      {...props}
    />
  )
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "no:flex no:w-fit no:items-center no:gap-2 no:text-sm no:font-medium no:group-data-[disabled=true]/field:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "no:text-left no:text-sm no:leading-normal no:font-normal no:text-muted-foreground no:group-has-data-horizontal/field:text-balance no:[[data-variant=legend]+&]:-mt-1.5",
        "no:last:mt-0 no:nth-last-2:-mt-1",
        "no:[&>a]:underline no:[&>a]:underline-offset-4 no:[&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn(
        "no:relative no:-my-2 no:h-5 no:text-sm no:group-data-[variant=outline]/field-group:-mb-2",
        className
      )}
      {...props}
    >
      <Separator className="no:absolute no:inset-0 no:top-1/2" />
      {children && (
        <span
          className="no:relative no:mx-auto no:block no:w-fit no:bg-background no:px-2 no:text-muted-foreground"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  )
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>
}) {
  const content = useMemo(() => {
    if (children) {
      return children
    }

    if (!errors?.length) {
      return null
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ]

    if (uniqueErrors?.length == 1) {
      return uniqueErrors[0]?.message
    }

    return (
      <ul className="no:ml-4 no:flex no:list-disc no:flex-col no:gap-1">
        {uniqueErrors.map(
          (error, index) =>
            error?.message && <li key={index}>{error.message}</li>
        )}
      </ul>
    )
  }, [children, errors])

  if (!content) {
    return null
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("no:text-sm no:font-normal no:text-destructive", className)}
      {...props}
    >
      {content}
    </div>
  )
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
}
