import type { Meta, StoryObj } from '@storybook/react';
import Card from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    title: { control: 'text' },
    content: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: 'Component Library',
    content: 'A reusable set of UI building blocks for fast product development.',
    imageSrc: 'https://placehold.co/320x160',
    backgroundColor: '#ffffff',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
};
