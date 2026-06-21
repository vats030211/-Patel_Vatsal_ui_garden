import type { Meta, StoryObj } from '@storybook/react';
import TableFooter from './TableFooter';

const meta: Meta<typeof TableFooter> = {
  title: 'Components/Table/TableFooter',
  component: TableFooter,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    content: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof TableFooter>;

export const Default: Story = {
  args: { content: '2 rows', backgroundColor: '#f3f4f6', disabled: false },
  render: (args) => (
    <table>
      <TableFooter {...args} />
    </table>
  ),
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
  render: (args) => (
    <table>
      <TableFooter {...args} />
    </table>
  ),
};
