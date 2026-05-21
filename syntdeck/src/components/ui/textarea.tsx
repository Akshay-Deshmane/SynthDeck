import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "no:flex no:field-sizing-content no:min-h-16 no:w-full no:rounded-lg no:border no:border-input no:bg-transparent no:px-2.5 no:py-2 no:text-base no:transition-colors no:outline-none no:placeholder:text-muted-foreground no:focus-visible:border-ring no:focus-visible:ring-3 no:focus-visible:ring-ring/50 no:disabled:cursor-not-allowed no:disabled:bg-input/50 no:disabled:opacity-50 no:aria-invalid:border-destructive no:aria-invalid:ring-3 no:aria-invalid:ring-destructive/20 no:md:text-sm no:dark:bg-input/30 no:dark:disabled:bg-input/80 no:dark:aria-invalid:border-destructive/50 no:dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
