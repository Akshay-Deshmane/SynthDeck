import { cn } from "@/lib/utils"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "no:pointer-events-none no:inline-flex no:h-5 no:w-fit no:min-w-5 no:items-center no:justify-center no:gap-1 no:rounded-sm no:bg-muted no:px-1 no:font-sans no:text-xs no:font-medium no:text-muted-foreground no:select-none no:in-data-[slot=tooltip-content]:bg-background/20 no:in-data-[slot=tooltip-content]:text-background no:dark:in-data-[slot=tooltip-content]:bg-background/10 no:[&_svg:not([class*=size-])]:size-3",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("no:inline-flex no:items-center no:gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
