"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"

function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("no:flex no:w-full no:flex-col", className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("no:not-last:border-b", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="no:flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "no:group/accordion-trigger no:relative no:flex no:flex-1 no:items-start no:justify-between no:rounded-lg no:border no:border-transparent no:py-2.5 no:text-left no:text-sm no:font-medium no:transition-all no:outline-none no:hover:underline no:focus-visible:border-ring no:focus-visible:ring-3 no:focus-visible:ring-ring/50 no:focus-visible:after:border-ring no:disabled:pointer-events-none no:disabled:opacity-50 no:**:data-[slot=accordion-trigger-icon]:ml-auto no:**:data-[slot=accordion-trigger-icon]:size-4 no:**:data-[slot=accordion-trigger-icon]:text-muted-foreground",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon data-slot="accordion-trigger-icon" className="no:pointer-events-none no:shrink-0 no:group-aria-expanded/accordion-trigger:hidden" />
        <ChevronUpIcon data-slot="accordion-trigger-icon" className="no:pointer-events-none no:hidden no:shrink-0 no:group-aria-expanded/accordion-trigger:inline" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="no:overflow-hidden no:text-sm no:data-open:animate-accordion-down no:data-closed:animate-accordion-up"
      {...props}
    >
      <div
        className={cn(
          "no:h-(--radix-accordion-content-height) no:pt-0 no:pb-2.5 no:[&_a]:underline no:[&_a]:underline-offset-3 no:[&_a]:hover:text-foreground no:[&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
