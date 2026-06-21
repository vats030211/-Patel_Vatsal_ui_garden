import type { Meta, StoryObj } from '@storybook/react';
import Text from './Text';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    content: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: {
    content: 'This is a paragraph of body text used throughout the library.',
    backgroundColor: 'transparent',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    content: 'This is a paragraph of body text used throughout the library.',
    backgroundColor: 'transparent',
    disabled: true,
  },
};
