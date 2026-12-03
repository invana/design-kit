import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import {
  AccessLevelPicker as Component,
  TypographyMuted,
  type AccessLevel,
  type AccessLevelPickerProps,
} from '@invana/ui';

import VARIANTS_JSON from '../../../../fixtures/ui-extended/access-level-picker.json';
import { attrs, jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Log, type Variant } from '../../../_story/variant-grid';

interface PickerVariant extends Variant {
  props: Pick<AccessLevelPickerProps, 'ladder' | 'value' | 'disabledLevels' | 'readOnly'> & { 'aria-label': string };
  note?: string;
}

const VARIANTS = VARIANTS_JSON as PickerVariant[];

interface Args {
  variant: string;
  onValueChange: (level: AccessLevel) => void;
}

const meta = {
  title: 'UI/UI Extended/AccessLevelPicker',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import * as React from 'react';", "import { AccessLevelPicker } from '@invana/ui';"],
            picked.map((v) => {
              const { value, ...rest } = v.props;
              return {
                comment: v.caption,
                setup: v.props.readOnly
                  ? undefined
                  : [
                      `const [value, setValue] = React.useState(${JSON.stringify(value)});`,
                      '// Called with the picked level, e.g. "readable".',
                      'const onValueChange = (next: AccessLevel) => setValue(next);',
                    ].join('\n'),
                call: jsx('AccessLevelPicker', {
                  ...attrs(rest),
                  value: v.props.readOnly ? JSON.stringify(value) : 'value',
                  onValueChange: v.props.readOnly ? undefined : 'onValueChange',
                }),
              };
            }),
          ),
        ),
      },
    },
  },
  args: { variant: 'All', onValueChange: fn() },
  argTypes: { variant: variantArg(VARIANTS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/** One picker, controlled: the level it shows is the one the story holds. */
function Live({ v, onValueChange, log }: { v: PickerVariant; onValueChange: Args['onValueChange']; log: Log }) {
  const [value, setValue] = React.useState(v.props.value);
  const change = (next: AccessLevel) => {
    setValue(next);
    onValueChange(next);
    log('onValueChange', next);
  };
  return (
    <>
      <Component {...v.props} value={value} onValueChange={change} />
      {v.note ? <TypographyMuted>{v.note}</TypographyMuted> : null}
    </>
  );
}

/**
 * Pick one rung of an access ladder in a row — a field's level, a path's access. The picked rung
 * takes its own colour, as `AccessLevelBadge` draws it. A rung that cannot be picked is drawn
 * disabled, so the ladder still reads whole.
 */
export const AccessLevelPicker: Story = {
  render: ({ variant, onValueChange }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v, log) => <Live v={v} onValueChange={onValueChange} log={log} />}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    await step('Pick Readable', async () => {
      const cell = within(canvas.getByRole('group', { name: 'Fields' }));
      await userEvent.click(cell.getByRole('radio', { name: 'Readable' }));
      await expect(args.onValueChange).toHaveBeenCalledWith('readable');
      await expect(cell.getByRole('radio', { name: 'Readable' })).toHaveAttribute('aria-checked', 'true');
    });
    await step('A rung not allowed cannot be picked', async () => {
      const cell = within(canvas.getByRole('group', { name: 'A rung not allowed' }));
      await expect(cell.getByRole('radio', { name: 'Masked' })).toBeDisabled();
    });
  },
};
