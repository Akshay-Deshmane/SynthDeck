"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"

import { cn } from "@/lib/utils"
import { MinusIcon } from "lucide-react"

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName
      )}
      spellCheck={false}
      className={cn("no:disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "no:flex no:items-center no:rounded-lg no:has-aria-invalid:border-destructive no:has-aria-invalid:ring-3 no:has-aria-invalid:ring-destructive/20 no:dark:has-aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "no:relative no:flex no:size-8 no:items-center no:justify-center no:border-y no:border-r no:border-input no:text-sm no:transition-all no:outline-none no:first:rounded-l-lg no:first:border-l no:last:rounded-r-lg no:aria-invalid:border-destructive no:data-[active=true]:z-10 no:data-[active=true]:border-ring no:data-[active=true]:ring-3 no:data-[active=true]:ring-ring/50 no:data-[active=true]:aria-invalid:border-destructive no:data-[active=true]:aria-invalid:ring-destructive/20 no:dark:bg-input/30 no:dark:data-[active=true]:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="no:pointer-events-none no:absolute no:inset-0 no:flex no:items-center no:justify-center">
          <div className="no:h-4 no:w-px no:animate-caret-blink no:bg-foreground no:duration-1000" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="no:flex no:items-center no:[&_svg:not([class*=size-])]:size-4"
      role="separator"
      {...props}
    >
      <MinusIcon
      />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
