import { type ReactNode, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeMenu, ThemeProvider, ThemeScope, ThemeSelector, type ThemeMode } from '@invana/themes';
import { Monitor, Moon, Palette, Sun } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Separator } from '@invana/ui';

const MODE_ICONS = { light: Sun, dark: Moon, system: Monitor };

const meta = {
  title: 'Themes/Theme Selector/Theme Selector',
  component: ThemeSelector,
  parameters: {
    layout: 'fullscreen',
    // Each story owns its theme via <ThemeProvider> — opt out of the toolbar decorator.
    selfThemed: true,
    docs: {
      description: {
        component:
          '`ThemeSelector` from `@invana/themes` picks the theme, the light / dark / system mode ' +
          'and, optionally, an accent. Inside a `<ThemeProvider>` it drives and persists the ' +
          'selection; the accent re-tints only what sits inside a `<ThemeScope>`. `ThemeMenu` puts ' +
          'the form layout in a popover behind a header icon. Building your own picker from the ' +
          'parts is under *Customising*.',
      },
    },
  },
} satisfies Meta<typeof ThemeSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A page that owns its theme (not persisted), with a preview the accent re-tints. */
function Page({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider storageKey={null}>
      <div className="min-h-screen space-y-6 bg-background p-6 text-foreground">
        {children}
        <Separator />
        <ThemeScope>
          <Preview />
        </ThemeScope>
      </div>
    </ThemeProvider>
  );
}

/** A small block that reacts to the active theme + accent. */
function Preview() {
  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Live preview</CardTitle>
        <CardDescription>Inside a ThemeScope, so the accent re-tints it.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-2">
        <Button size="sm">Primary</Button>
        <Button size="sm" variant="secondary">Secondary</Button>
        <Button size="sm" variant="outline">Outline</Button>
        <Badge>Badge</Badge>
      </CardContent>
    </Card>
  );
}

/** No props: the inline layout — theme dropdown · mode toggle (text labels) · accent swatches. */
export const Default: Story = {
  render: () => (
    <Page>
      <ThemeSelector />
    </Page>
  ),
};

/** Every prop as a control. */
export const Playground: Story = {
  args: {
    layout: 'form',
    themeVariant: 'cards',
    showTheme: true,
    showMode: true,
    showAccent: true,
    resetAccentOnThemeChange: true,
    labels: { theme: 'Theme', mode: 'Mode', accent: 'Accent' },
  },
  argTypes: {
    layout: { control: 'inline-radio', options: ['inline', 'form'] },
    themeVariant: { control: 'inline-radio', options: ['cards', 'select'] },
  },
  render: (args) => (
    <Page>
      <div className="max-w-3xl">
        <ThemeSelector {...args} modeIcons={MODE_ICONS} />
      </div>
    </Page>
  ),
};

/** `layout="inline"` for a header strip; `layout="form"` for a settings panel. */
export const Layouts: Story = {
  render: () => (
    <Page>
      <section className="space-y-2">
        <h3 className="font-medium">layout="inline"</h3>
        <ThemeSelector layout="inline" modeIcons={MODE_ICONS} />
      </section>
      <Separator />
      <section className="max-w-3xl space-y-2">
        <h3 className="font-medium">layout="form"</h3>
        <ThemeSelector layout="form" modeIcons={MODE_ICONS} />
      </section>
    </Page>
  ),
};

/** The theme field as cards (every theme shown) or as a compact select. */
export const ThemeVariants: Story = {
  name: 'Theme variants',
  render: () => (
    <Page>
      <div className="grid max-w-5xl gap-6 md:grid-cols-2">
        <ThemeSelector
          layout="form"
          themeVariant="cards"
          showMode={false}
          showAccent={false}
          labels={{ theme: 'themeVariant="cards"' }}
        />
        <ThemeSelector
          layout="form"
          themeVariant="select"
          showMode={false}
          showAccent={false}
          labels={{ theme: 'themeVariant="select"' }}
        />
      </div>
    </Page>
  ),
};

/** Show only the fields you need: `showTheme`, `showMode`, `showAccent`. */
export const Fields: Story = {
  render: () => (
    <Page>
      <div className="grid max-w-5xl gap-6 md:grid-cols-3">
        <ThemeSelector layout="form" showMode={false} showAccent={false} labels={{ theme: 'Theme only' }} />
        <ThemeSelector
          layout="form"
          showTheme={false}
          showAccent={false}
          modeIcons={MODE_ICONS}
          labels={{ mode: 'Mode only' }}
        />
        <ThemeSelector layout="form" showTheme={false} showMode={false} labels={{ accent: 'Accent only' }} />
      </div>
    </Page>
  ),
};

/** Drive any field from outside with a value + handler (e.g. a form library). */
export const Controlled: Story = {
  render: function Render() {
    const [theme, setTheme] = useState('ocean');
    const [mode, setMode] = useState<ThemeMode>('dark');
    const [accent, setAccent] = useState<string | null>(null);
    return (
      <Page>
        <div className="max-w-3xl space-y-4">
          <ThemeSelector
            layout="form"
            modeIcons={MODE_ICONS}
            theme={theme}
            mode={mode}
            accent={accent}
            onThemeChange={setTheme}
            onModeChange={setMode}
            onAccentChange={setAccent}
          />
          <pre className="rounded-control border bg-muted p-3 text-sm">
            {JSON.stringify({ theme, mode, accent }, null, 2)}
          </pre>
        </div>
      </Page>
    );
  },
};

/**
 * `ThemeMenu`: the form layout in a popover behind a header icon. Pass the
 * trigger `icon` and `modeIcons`; `showAccent` adds the accent swatches.
 */
export const Menu: Story = {
  name: 'Theme Menu',
  render: () => (
    <Page>
      <header className="flex items-center justify-between rounded-surface border px-4 py-2">
        <span className="font-medium">Invana</span>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">default</span>
          <ThemeMenu icon={Palette} modeIcons={MODE_ICONS} />
          <span className="text-sm text-muted-foreground">showAccent</span>
          <ThemeMenu icon={Palette} modeIcons={MODE_ICONS} showAccent />
          <span className="text-sm text-muted-foreground">no icon</span>
          <ThemeMenu modeIcons={MODE_ICONS} />
        </div>
      </header>
    </Page>
  ),
};
