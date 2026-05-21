import * as React from "react"

import { cn } from "@/lib/utils"
import { ChevronDownIcon } from "lucide-react"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn(
        "no:group/native-select no:relative no:w-fit no:has-[select:disabled]:opacity-50",
        className
      )}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className="no:h-8 no:w-full no:min-w-0 no:appearance-none no:rounded-lg no:border no:border-input no:bg-transparent no:py-1 no:pr-8 no:pl-2.5 no:text-sm no:transition-colors no:outline-none no:select-none no:selection:bg-primary no:selection:text-primary-foreground no:placeholder:text-muted-foreground no:focus-visible:border-ring no:focus-visible:ring-3 no:focus-visible:ring-ring/50 no:disabled:pointer-events-none no:disabled:cursor-not-allowed no:aria-invalid:border-destructive no:aria-invalid:ring-3 no:aria-invalid:ring-destructive/20 no:data-[size=sm]:h-7 no:data-[size=sm]:rounded-[min(var(--radius-md),10px)] no:data-[size=sm]:py-0.5 no:dark:bg-input/30 no:dark:hover:bg-input/50 no:dark:aria-invalid:border-destructive/50 no:dark:aria-invalid:ring-destructive/40"
        {...props}
      />
      <ChevronDownIcon className="no:pointer-events-none no:absolute no:top-1/2 no:right-2.5 no:size-4 no:-translate-y-1/2 no:text-muted-foreground no:select-none" aria-hidden="true" data-slot="native-select-icon" />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("no:bg-[Canvas] no:text-[CanvasText]", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("no:bg-[Canvas] no:text-[CanvasText]", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
