"use client"

import * as React from "react"
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
  type Locale,
} from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from "lucide-react"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "no:group/calendar no:bg-background no:p-2 no:[--cell-radius:var(--radius-md)] no:[--cell-size:--spacing(7)] no:in-data-[slot=card-content]:bg-transparent no:in-data-[slot=popover-content]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("no:w-fit", defaultClassNames.root),
        months: cn(
          "no:relative no:flex no:flex-col no:gap-4 no:md:flex-row",
          defaultClassNames.months
        ),
        month: cn("no:flex no:w-full no:flex-col no:gap-4", defaultClassNames.month),
        nav: cn(
          "no:absolute no:inset-x-0 no:top-0 no:flex no:w-full no:items-center no:justify-between no:gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "no:size-(--cell-size) no:p-0 no:select-none no:aria-disabled:opacity-50",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "no:size-(--cell-size) no:p-0 no:select-none no:aria-disabled:opacity-50",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "no:flex no:h-(--cell-size) no:w-full no:items-center no:justify-center no:px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "no:flex no:h-(--cell-size) no:w-full no:items-center no:justify-center no:gap-1.5 no:text-sm no:font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "no:relative no:rounded-(--cell-radius)",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "no:absolute no:inset-0 no:bg-popover no:opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "no:font-medium no:select-none",
          captionLayout === "label"
            ? "no:text-sm"
            : "no:flex no:items-center no:gap-1 no:rounded-(--cell-radius) no:text-sm no:[&>svg]:size-3.5 no:[&>svg]:text-muted-foreground",
          defaultClassNames.caption_label
        ),
        table: "no:w-full no:border-collapse",
        weekdays: cn("no:flex", defaultClassNames.weekdays),
        weekday: cn(
          "no:flex-1 no:rounded-(--cell-radius) no:text-[0.8rem] no:font-normal no:text-muted-foreground no:select-none",
          defaultClassNames.weekday
        ),
        week: cn("no:mt-2 no:flex no:w-full", defaultClassNames.week),
        week_number_header: cn(
          "no:w-(--cell-size) no:select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "no:text-[0.8rem] no:text-muted-foreground no:select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "no:group/day no:relative no:aspect-square no:h-full no:w-full no:rounded-(--cell-radius) no:p-0 no:text-center no:select-none no:[&:last-child[data-selected=true]_button]:rounded-r-(--cell-radius)",
          props.showWeekNumber
            ? "no:[&:nth-child(2)[data-selected=true]_button]:rounded-l-(--cell-radius)"
            : "no:[&:first-child[data-selected=true]_button]:rounded-l-(--cell-radius)",
          defaultClassNames.day
        ),
        range_start: cn(
          "no:relative no:isolate no:z-0 no:rounded-l-(--cell-radius) no:bg-muted no:after:absolute no:after:inset-y-0 no:after:right-0 no:after:w-4 no:after:bg-muted",
          defaultClassNames.range_start
        ),
        range_middle: cn("no:rounded-none", defaultClassNames.range_middle),
        range_end: cn(
          "no:relative no:isolate no:z-0 no:rounded-r-(--cell-radius) no:bg-muted no:after:absolute no:after:inset-y-0 no:after:left-0 no:after:w-4 no:after:bg-muted",
          defaultClassNames.range_end
        ),
        today: cn(
          "no:rounded-(--cell-radius) no:bg-muted no:text-foreground no:data-[selected=true]:rounded-none",
          defaultClassNames.today
        ),
        outside: cn(
          "no:text-muted-foreground no:aria-selected:text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn(
          "no:text-muted-foreground no:opacity-50",
          defaultClassNames.disabled
        ),
        hidden: cn("no:invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon className={cn("no:size-4", className)} {...props} />
            )
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon className={cn("no:size-4", className)} {...props} />
            )
          }

          return (
            <ChevronDownIcon className={cn("no:size-4", className)} {...props} />
          )
        },
        DayButton: ({ ...props }) => (
          <CalendarDayButton locale={locale} {...props} />
        ),
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="no:flex no:size-(--cell-size) no:items-center no:justify-center no:text-center">
                {children}
              </div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "no:relative no:isolate no:z-10 no:flex no:aspect-square no:size-auto no:w-full no:min-w-(--cell-size) no:flex-col no:gap-1 no:border-0 no:leading-none no:font-normal no:group-data-[focused=true]/day:relative no:group-data-[focused=true]/day:z-10 no:group-data-[focused=true]/day:border-ring no:group-data-[focused=true]/day:ring-[3px] no:group-data-[focused=true]/day:ring-ring/50 no:data-[range-end=true]:rounded-(--cell-radius) no:data-[range-end=true]:rounded-r-(--cell-radius) no:data-[range-end=true]:bg-primary no:data-[range-end=true]:text-primary-foreground no:data-[range-middle=true]:rounded-none no:data-[range-middle=true]:bg-muted no:data-[range-middle=true]:text-foreground no:data-[range-start=true]:rounded-(--cell-radius) no:data-[range-start=true]:rounded-l-(--cell-radius) no:data-[range-start=true]:bg-primary no:data-[range-start=true]:text-primary-foreground no:data-[selected-single=true]:bg-primary no:data-[selected-single=true]:text-primary-foreground no:dark:hover:text-foreground no:[&>span]:text-xs no:[&>span]:opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
