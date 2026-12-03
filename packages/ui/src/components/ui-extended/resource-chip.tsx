import * as React from "react"

import { cn } from "../../lib/utils"

/** A tag's colour: what the state means. */
export type ResourceTagTone = "muted" | "info" | "success" | "warning" | "destructive"

const TAG_TONE: Record<ResourceTagTone, string> = {
  muted: "text-muted-foreground",
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
}

export interface ResourceTag {
  /** `Private`, `Cloud`, `sees nothing`. */
  label: React.ReactNode
  tone?: ResourceTagTone
}

export interface ResourceChipProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** A 12px lucide icon or a `BrandMark`: what kind of thing this is at a glance. */
  icon?: React.ReactNode
  name: React.ReactNode
  /** One muted word after the name: `LLM provider`, `MCP server`, `job`, `cap`. */
  kind?: React.ReactNode
  /** Its state, in a segment at the chip's end: Private, Cloud, sees nothing. */
  tag?: ResourceTag
  /** Drawn faint: it sees nothing, or is not in play. */
  muted?: boolean
  /** Opens it. Given, the chip is a button. */
  onOpen?: () => void
}

/**
 * A thing a rule names — a policy, an LLM provider, an MCP server — as a 22px
 * chip: its icon, its name, a muted word for its kind and an optional tag.
 *
 * Identity, like {@link AgentChip}, so it takes no tone of its own; the state
 * of the thing (Private or Cloud, sees nothing) goes in `tag`, a segment ruled
 * off at the chip's end in the state's colour, so it reads as a status beside
 * the name instead of colouring it. The name is the last thing to truncate.
 * With `onOpen` it is a button that opens the thing.
 */
export const ResourceChip = React.forwardRef<HTMLElement, ResourceChipProps>(
  ({ icon, name, kind, tag, muted, onOpen, className, ...props }, ref) => {
    const body = (
      <>
        {icon ? <span className="flex shrink-0 items-center text-muted-foreground [&_svg]:size-3">{icon}</span> : null}
        <span className="min-w-0 shrink truncate font-medium">{name}</span>
        {kind ? <span className="min-w-0 shrink-[4] truncate text-sm text-muted-foreground">{kind}</span> : null}
        {tag ? (
          <span
            className={cn(
              "flex shrink-0 items-center self-stretch border-s border-border ps-1.5 text-sm font-medium",
              muted && "border-dashed",
              TAG_TONE[tag.tone ?? "muted"],
            )}
          >
            {tag.label}
          </span>
        ) : null}
      </>
    )
    const classes = cn(
      "inline-flex h-control-xs max-w-full shrink-0 items-center gap-1.5 rounded-control border border-border px-1.5",
      muted && "border-dashed text-muted-foreground opacity-80",
      onOpen &&
        "cursor-pointer hover:bg-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
      className,
    )
    return onOpen ? (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        onClick={onOpen}
        className={classes}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {body}
      </button>
    ) : (
      <span ref={ref as React.Ref<HTMLSpanElement>} className={classes} {...props}>
        {body}
      </span>
    )
  },
)
ResourceChip.displayName = "ResourceChip"
