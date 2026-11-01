import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuItemDescription,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@invana/ui';
import { Bot, Cpu, House, Search, Settings, Shield } from 'lucide-react';

import data from '../../../../fixtures/ui/dropdown-menu-item-description.json';
import { snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Log, type Variant } from '../../../_story/variant-grid';

/** Icons are named in the JSON; a consumer draws its own. */
const ICONS = { home: House, bot: Bot, cpu: Cpu, search: Search, shield: Shield, settings: Settings } as const;

interface ItemSpec {
  value: string;
  label: string;
  icon: keyof typeof ICONS;
  description: string;
}

interface DescriptionVariant extends Variant {
  trigger: string;
  groups: { heading: string; items: ItemSpec[] }[];
}

const VARIANTS = data as DescriptionVariant[];

interface Args {
  variant: string;
  onSelect: (value: string) => void;
}

const meta = {
  title: 'UI/UI/DropdownMenuItemDescription',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            [
              "import {\n  Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuItemDescription,\n  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,\n} from '@invana/ui';",
            ],
            picked.map((v) => ({
              comment: v.caption,
              data: { groups: v.groups },
              setup: "// onSelect receives the item's value; ICONS maps a name to a lucide icon.",
              call: [
                '<DropdownMenu>',
                `  <DropdownMenuTrigger asChild><Button variant="outline">${v.trigger}</Button></DropdownMenuTrigger>`,
                '  <DropdownMenuContent align="start">',
                '    {groups.map((g, n) => (',
                '      <React.Fragment key={g.heading}>',
                '        {n ? <DropdownMenuSeparator /> : null}',
                '        <DropdownMenuLabel>{g.heading}</DropdownMenuLabel>',
                '        {g.items.map(({ value, label, icon: Icon, description }) => (',
                '          <DropdownMenuItem key={value} onSelect={() => onSelect(value)}>',
                '            <Icon />',
                '            {label}',
                '            <DropdownMenuItemDescription>{description}</DropdownMenuItemDescription>',
                '          </DropdownMenuItem>',
                '        ))}',
                '      </React.Fragment>',
                '    ))}',
                '  </DropdownMenuContent>',
                '</DropdownMenu>',
              ].join('\n'),
            })),
          ),
        ),
      },
    },
  },
  args: { variant: 'All', onSelect: fn() },
  argTypes: { variant: variantArg(VARIANTS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

function Live({ v, args, log }: { v: DescriptionVariant; args: Args; log: Log }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{v.trigger}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {v.groups.map((g, n) => (
          <React.Fragment key={g.heading}>
            {n ? <DropdownMenuSeparator /> : null}
            <DropdownMenuLabel>{g.heading}</DropdownMenuLabel>
            {g.items.map(({ value, label, icon, description }) => {
              const Glyph = ICONS[icon];
              return (
                <DropdownMenuItem
                  key={value}
                  onSelect={() => {
                    args.onSelect(value);
                    log('onSelect', value);
                  }}
                >
                  <Glyph />
                  {label}
                  <DropdownMenuItemDescription>{description}</DropdownMenuItemDescription>
                </DropdownMenuItem>
              );
            })}
          </React.Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * An item with one muted line under its name — the launcher's rows, grouped by place, from
 * `fixtures/ui/dropdown-menu-item-description.json`. The line sits under the name, not under the
 * icon, and is part of the item's accessible name. Pick an item: `onSelect` sends its value.
 */
export const DropdownMenuItemDescriptionStory: Story = {
  name: 'DropdownMenuItemDescription',
  render: (args) => (
    <VariantGrid variants={VARIANTS} variant={args.variant}>
      {(v, log) => <Live v={v} args={args} log={log} />}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const v = VARIANTS[0]!;
    const cell = within(within(canvasElement).getByRole('group', { name: v.caption }));
    const page = within(canvasElement.ownerDocument.body);
    await step('The description is part of the item’s name', async () => {
      await userEvent.click(cell.getByRole('button', { name: v.trigger }));
      await userEvent.click(await page.findByRole('menuitem', { name: /IAM\s*Who may do what, here/ }));
      await expect(args.onSelect).toHaveBeenCalledWith('iam');
    });
  },
};
