import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { Circle } from "lucide-react"

import { cn } from "@invana/ui"

export interface RadioCardGroupProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> {
  /** Fixed column count; omitted, the cards share the row in equal columns. */
  columns?: number
}

/** A radio group drawn as a row of equal cards. Arrow keys move the choice. */
const RadioCardGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  RadioCardGroupProps
>(({ className, columns, style, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Root
      ref={ref}
      className={cn(
        "grid grid-cols-[repeat(auto-fit,minmax(0,1fr))] gap-3",
        className
      )}
      style={
        columns
          ? { ...style, gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }
          : style
      }
      {...props}
    />
  )
})
RadioCardGroup.displayName = "RadioCardGroup"

export interface RadioCardGroupItemProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    "children" | "title"
  > {
  /** The bold first line, next to the radio dot. */
  title: React.ReactNode
  /** Muted text under the title; for a disabled card, the reason. */
  description?: React.ReactNode
}

/** One card of a `RadioCardGroup`: a radio dot and title, then a description. */
const RadioCardGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioCardGroupItemProps
>(({ className, title, description, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "group flex flex-col items-start gap-1.5 rounded-lg border border-input bg-card p-3 text-left text-sm ring-offset-background transition-colors hover:bg-accent/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=checked]:border-primary data-[state=checked]:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-card",
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-2 font-semibold text-foreground">
        <span
          aria-hidden
          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-muted-foreground/60 group-data-[state=checked]:border-primary"
        >
          <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
            <Circle className="h-2.5 w-2.5 fill-primary text-primary" />
          </RadioGroupPrimitive.Indicator>
        </span>
        {title}
      </span>
      {description ? (
        <span className="text-xs font-normal leading-snug text-muted-foreground">
          {description}
        </span>
      ) : null}
    </RadioGroupPrimitive.Item>
  )
})
RadioCardGroupItem.displayName = "RadioCardGroupItem"

export { RadioCardGroup, RadioCardGroupItem }
