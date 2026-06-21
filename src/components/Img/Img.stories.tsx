import type { Meta, StoryObj } from '@storybook/react';
import Img from './Img';

const meta: Meta<typeof Img> = {
  title: 'Components/Img',
  component: Img,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Img>;

export const Default: Story = {
  args: {
    src: 'https://placehold.co/200x150',
    alt: 'Placeholder image',
    backgroundColor: 'transparent',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
};
