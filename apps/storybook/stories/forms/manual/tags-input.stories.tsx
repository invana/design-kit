import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Label, TagsInput } from '@invana/forms';

interface Args {
  onChange: (tags: string[]) => void;
}

const meta = {
  title: 'Forms/Manual/TagsInput',
  parameters: { layout: 'padded' },
  args: { onChange: fn() },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

const TAG = /^[a-z][a-z0-9_-]{0,31}$/;

/** A property's tags, with the tags in use offered under the field. */
function PropertyTags({ onChange }: Args) {
  const [tags, setTags] = React.useState<string[]>(['reference-data']);
  return (
    <div className="flex w-[420px] flex-col gap-1.5">
      <Label htmlFor="tags">Tags</Label>
      <TagsInput
        id="tags"
        value={tags}
        onChange={(next) => {
          setTags(next);
          onChange(next);
        }}
        suggestions={[
          { tag: 'pii', count: 4 },
          { tag: 'financial', count: 2 },
          { tag: 'reference-data', count: 9 },
        ]}
        pattern={TAG}
        patternHint="Lowercase letters, digits, - and _"
        max={16}
      />
    </div>
  );
}

/**
 * Short tags as chips, each removable; Enter or a comma adds what is typed, Backspace on an empty
 * input removes the last, a tag in use adds itself. A tag that does not match `pattern` is refused
 * and said so under the field.
 */
export const TagsInputStory: Story = {
  name: 'TagsInput',
  render: (args) => <PropertyTags {...args} />,
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Tags');
    await step('A tag in use adds itself', async () => {
      await userEvent.click(canvas.getByRole('button', { name: /pii/ }));
      await expect(args.onChange).toHaveBeenLastCalledWith(['reference-data', 'pii']);
    });
    await step('A typed tag that is not one is refused', async () => {
      await userEvent.type(input, 'Personal Data{enter}');
      await expect(canvas.getByRole('alert')).toHaveTextContent('Personal Data');
    });
    await step('A tag is removed', async () => {
      await userEvent.clear(input);
      await userEvent.click(canvas.getByRole('button', { name: 'Remove pii' }));
      await expect(args.onChange).toHaveBeenLastCalledWith(['reference-data']);
    });
  },
};
