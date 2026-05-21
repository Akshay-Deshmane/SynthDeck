"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "no:relative no:flex no:w-full no:touch-none no:items-center no:select-none no:data-disabled:opacity-50 no:data-vertical:h-full no:data-vertical:min-h-40 no:data-vertical:w-auto no:data-vertical:flex-col",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="no:relative no:grow no:overflow-hidden no:rounded-full no:bg-muted no:data-horizontal:h-1 no:data-horizontal:w-full no:data-vertical:h-full no:data-vertical:w-1"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="no:absolute no:bg-primary no:select-none no:data-horizontal:h-full no:data-vertical:w-full"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="no:relative no:block no:size-3 no:shrink-0 no:rounded-full no:border no:border-ring no:bg-white no:ring-ring/50 no:transition-[color,box-shadow] no:select-none no:after:absolute no:after:-inset-2 no:hover:ring-3 no:focus-visible:ring-3 no:focus-visible:outline-hidden no:active:ring-3 no:disabled:pointer-events-none no:disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
