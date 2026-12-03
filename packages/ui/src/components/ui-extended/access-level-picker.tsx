import * as React from "react"

import { SegmentedControl, type SegmentedControlProps } from "../ui/segmented-control"
import { ACCESS_LADDERS, type AccessLadder, type AccessLevel } from "./access-level"

export interface AccessLevelPickerProps
  extends Omit<SegmentedControlProps, "options" | "value" | "defaultValue" | "onValueChange" | "variant" | "stretch"> {
  /** `fields` (Hidden · Metadata only · Masked · Readable) or `files` (None · Read · Read and write). */
  ladder: AccessLadder
  value: AccessLevel | null
  onValueChange?: (level: AccessLevel) => void
  /**
   * Rungs that cannot be picked here — above what people may see, or a level
   * a free-text field never takes (Masked). Drawn, so the ladder still reads
   * whole.
   */
  disabledLevels?: AccessLevel[]
}

/**
 * Pick one rung of an access ladder, in one row: a field's level, a path's
 * access, or what fields not listed get.
 *
 * A `SegmentedControl` whose picked rung takes the rung's own colour, as
 * {@link AccessLevelBadge} draws it, so the pick and every badge of that level
 * agree. Defaults to the row scale (`xs`), as it sits in a table row.
 */
export const AccessLevelPicker = React.forwardRef<HTMLDivElement, AccessLevelPickerProps>(
  ({ ladder, value, onValueChange, disabledLevels = [], size = "xs", ...props }, ref) => (
    <SegmentedControl
      ref={ref}
      size={size}
      options={ACCESS_LADDERS[ladder].map((rung) => ({
        value: rung.level,
        label: rung.label,
        tone: rung.tone,
        disabled: disabledLevels.includes(rung.level),
      }))}
      value={value}
      onValueChange={(next) => onValueChange?.(next as AccessLevel)}
      {...props}
    />
  ),
)
AccessLevelPicker.displayName = "AccessLevelPicker"
