import type { Meta, StoryObj } from '@storybook/react';
import TableHeader from './TableHeader';

const meta: Meta<typeof TableHeader> = {
  title: 'Components/Table/TableHeader',
  component: TableHeader,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof TableHeader>;

export const Default: Story = {
  args: {
    columns: ['Name', 'Role', 'Status'],
    backgroundColor: '#f3f4f6',
    disabled: false,
  },
  render: (args) => (
    <table>
      <TableHeader {...args} />
    </table>
  ),
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
  render: (args) => (
    <table>
      <TableHeader {...args} />
    </table>
  ),
};
