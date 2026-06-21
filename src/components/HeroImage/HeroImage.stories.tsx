import type { Meta, StoryObj } from '@storybook/react';
import HeroImage from './HeroImage';

const meta: Meta<typeof HeroImage> = {
  title: 'Components/HeroImage',
  component: HeroImage,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof HeroImage>;

export const Default: Story = {
  args: {
    src: 'https://placehold.co/1200x500',
    alt: 'Hero banner',
    title: 'Welcome to UI Garden',
    subtitle: 'A component library built with React, TypeScript, and Storybook',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
};
