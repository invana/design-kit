import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ThemeProvider,
  ThemeScope,
  ThemeSelector,
  ThemeSwatches,
  useTheme,
  type AccentColor,
  type ThemeMode,
} from "@invana/themes";
import { Check, Laptop, MoonStar, Palette, SunMedium } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Separator,
  ToggleGroup,
  ToggleGroupItem,
  cn,
} from "@invana/ui";

const meta = {
  title: "Themes/Theme Selector/Customising",
  parameters: {
    layout: "fullscreen",
    selfThemed: true,
    docs: {
      description: {
        component:
          "Two ways to make the theme picker your own. **Custom options**: keep `ThemeSelector` and " +
          "pass your own `themes`, `accents`, `labels` and `modeIcons`. **Built from parts**: write " +
          "the picker yourself — `useTheme()` for the state, `ThemeSwatches` for an accurate colour " +
          "preview, and `@invana/ui` pieces for the layout.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Page({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider storageKey={null}>
      <div className="min-h-screen space-y-6 bg-background p-6 text-foreground">
        {children}
        <Separator />
        <ThemeScope>
          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Live preview</CardTitle>
              <CardDescription>
                Follows the theme, mode and accent picked above.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-2">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="outline">
                Outline
              </Button>
              <Badge>Badge</Badge>
            </CardContent>
          </Card>
        </ThemeScope>
      </div>
    </ThemeProvider>
  );
}

/** A brand palette of three accents instead of the default twelve. */
const BRAND_ACCENTS: AccentColor[] = [
  {
    id: "brand",
    name: "Brand",
    swatch: "#7c3aed",
    light: "262 83% 58%",
    dark: "262 83% 70%",
  },
  {
    id: "signal",
    name: "Signal",
    swatch: "#f97316",
    light: "24 95% 53%",
    dark: "24 95% 65%",
  },
  {
    id: "calm",
    name: "Calm",
    swatch: "#0ea5e9",
    light: "199 89% 48%",
    dark: "198 93% 60%",
  },
];

/** `ThemeSelector` offering four themes, a brand accent palette and its own wording. */
function CustomOptionsDemo() {
  const { themes } = useTheme();
  return (
    <div className="max-w-3xl">
      <ThemeSelector
        layout="form"
        themes={themes.filter((t) =>
          ["default", "ocean", "forest", "rose"].includes(t.id),
        )}
        accents={BRAND_ACCENTS}
        labels={{ theme: "Look", mode: "Brightness", accent: "Highlight" }}
        modeIcons={{ light: SunMedium, dark: MoonStar, system: Laptop }}
      />
    </div>
  );
}

/** Keep `ThemeSelector`; choose which themes and accents it offers and how it is labelled. */
export const CustomOptions: Story = {
  name: "Custom options",
  render: () => (
    <Page>
      <CustomOptionsDemo />
    </Page>
  ),
};

const MODES: { value: ThemeMode; label: string; icon: typeof SunMedium }[] = [
  { value: "light", label: "Light", icon: SunMedium },
  { value: "dark", label: "Dark", icon: MoonStar },
  { value: "system", label: "System", icon: Laptop },
];

/**
 * A picker written from scratch: a list of rows (swatches + name + check) and a
 * mode toggle, in a popover. `useTheme()` holds the state; `ThemeSwatches`
 * renders each theme in its own real colours.
 */
function MyThemePicker() {
  const { theme, setTheme, mode, setMode, isDark, themes } = useTheme();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          <Palette />
          {themes.find((t) => t.id === theme)?.name}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64 space-y-3 p-2">
        <div role="listbox" aria-label="Theme" className="space-y-0.5">
          {themes.map((t) => {
            const selected = t.id === theme;
            return (
              <button
                key={t.id}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => setTheme(t.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-control px-2 py-1.5 text-left hover:bg-muted",
                  selected && "bg-muted",
                )}
              >
                <ThemeSwatches themeId={t.id} isDark={isDark} />
                <span className="flex-1">{t.name}</span>
                {selected && <Check className="size-4 text-primary" />}
              </button>
            );
          })}
        </div>
        <Separator />
        <ToggleGroup
          type="single"
          value={mode}
          onValueChange={(v: string) => v && setMode(v as ThemeMode)}
          className="w-full"
        >
          {MODES.map(({ value, label, icon: Icon }) => (
            <ToggleGroupItem
              key={value}
              value={value}
              aria-label={label}
              className="flex-1"
            >
              <Icon />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </PopoverContent>
    </Popover>
  );
}

/** Your own layout over the same state — see `MyThemePicker` in this file. */
export const BuiltFromParts: Story = {
  name: "Built from parts",
  render: () => (
    <Page>
      <MyThemePicker />
    </Page>
  ),
};

/** Every theme's `ThemeSwatches`, light and dark side by side. */
function SwatchTable() {
  const { themes } = useTheme();
  return (
    <div className="grid max-w-md grid-cols-[auto_auto_1fr] items-center gap-x-4 gap-y-2">
      <span className="text-sm text-muted-foreground">light</span>
      <span className="text-sm text-muted-foreground">dark</span>
      <span />
      {themes.map((t) => (
        <div key={t.id} className="contents">
          <ThemeSwatches themeId={t.id} isDark={false} />
          <ThemeSwatches themeId={t.id} isDark />
          <span>{t.name}</span>
        </div>
      ))}
    </div>
  );
}

/** The preview building block on its own: every theme, in light and dark. */
export const Swatches: Story = {
  render: () => (
    <Page>
      <SwatchTable />
    </Page>
  ),
};
