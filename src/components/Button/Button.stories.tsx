import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    label: 'Click me',
    backgroundColor: '#3b82f6',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Click me',
    backgroundColor: '#3b82f6',
    disabled: true,
  },
};
