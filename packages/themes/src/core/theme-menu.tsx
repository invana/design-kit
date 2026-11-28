import React from 'react';
import { Button, Popover, PopoverContent, PopoverTrigger, cn } from '@invana/ui';
import { ThemeSelector, type ModeIcons, type ThemeSelectorProps } from './theme-selector';

/** Picker props forwarded straight to `<ThemeSelector>`. */
type ForwardedSelectorProps = Pick<ThemeSelectorProps, 'themes' | 'accents' | 'labels'>;

export interface ThemeMenuProps extends ForwardedSelectorProps {
  /**
   * The trigger's icon — any icon component (e.g. `lucide-react`'s `Palette`),
   * so the package never bundles an icon library. Omit for a text trigger.
   */
  icon?: React.ElementType;
  /** Icons for the light / dark / system toggle. Omit for text labels. */
  modeIcons?: ModeIcons;
  /**
   * Offer the accent swatches. The accent re-tints only what sits inside a
   * `<ThemeScope>`, so turn it on where the app is wrapped in one. @default false
   */
  showAccent?: boolean;
  /** Accessible name and tooltip of the trigger. @default "Theme" */
  label?: string;
  /** Popover alignment against the trigger. @default "end" */
  align?: 'start' | 'center' | 'end';
  /** Extra classes for the trigger button. */
  className?: string;
  /** Extra classes for the popover body (e.g. a different width). */
  contentClassName?: string;
}

/**
 * A header theme picker: an icon button that opens a popover holding the theme
 * cards, the light / dark / system toggle and, optionally, the accent swatches —
 * the `layout="form"` `<ThemeSelector>` in a popover. Inside a `<ThemeProvider>`
 * every change applies and persists at once.
 *
 * @example
 * ```tsx
 * <ThemeMenu icon={Palette} modeIcons={{ light: Sun, dark: Moon, system: Monitor }} />
 * ```
 */
export const ThemeMenu: React.FC<ThemeMenuProps> = ({
  icon: Icon,
  modeIcons,
  showAccent = false,
  label = 'Theme',
  align = 'end',
  className,
  contentClassName,
  themes,
  accents,
  labels,
}) => (
  <Popover>
    <PopoverTrigger asChild>
      <Button
        variant="ghost"
        size={Icon ? 'icon-sm' : 'sm'}
        aria-label={label}
        title={label}
        className={className}
      >
        {Icon ? <Icon /> : label}
      </Button>
    </PopoverTrigger>
    <PopoverContent align={align} className={cn('w-auto max-w-[calc(100vw-2rem)]', contentClassName)}>
      <ThemeSelector
        layout="form"
        themeVariant="cards"
        showAccent={showAccent}
        modeIcons={modeIcons}
        themes={themes}
        accents={accents}
        labels={labels}
        className="max-w-[26rem]"
      />
    </PopoverContent>
  </Popover>
);
