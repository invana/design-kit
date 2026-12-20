import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppStatusBar } from '@invana/ui';

const meta = {
  title: 'UI/UI Extended/AppStatusBar',
  component: AppStatusBar,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppStatusBar>;
export default meta;
type Story = StoryObj<typeof meta>;

const MIDDLE = '4 models · 13 node · 27 edge types · 13 stitches';

/** Footer (board): graph + health, what it holds, loads running, theme. */
export const Footer: Story = {
  args: { state: 'airways · Neo4j · healthy', running: 2, theme: 'Dark', children: MIDDLE },
};

/** Footer with a coloured flag after the middle: valid. */
export const FooterValid: Story = {
  args: { ...Footer.args, flag: 'valid', flagTone: 'success' },
};

/** Footer with a coloured flag: staged. */
export const FooterStaged: Story = {
  args: { ...Footer.args, flag: '3 staged', flagTone: 'warning' },
};

/** Footer with a coloured flag: invalid. */
export const FooterInvalid: Story = {
  args: { ...Footer.args, flag: '2 invalid', flagTone: 'error' },
};

/** Nothing running: the "N running" cluster is absent. */
export const FooterIdle: Story = {
  args: { ...Footer.args, running: 0 },
};

/** Footer with the build version behind a rule. */
export const FooterWithVersion: Story = {
  args: { ...Footer.args, end: 'v0.0.46' },
};
