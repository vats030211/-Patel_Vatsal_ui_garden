import type { Meta, StoryObj } from '@storybook/react';
import TableCell from './TableCell';

const meta: Meta<typeof TableCell> = {
  title: 'Components/Table/TableCell',
  component: TableCell,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    content: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof TableCell>;

export const Default: Story = {
  args: { content: 'Jane Doe', backgroundColor: 'transparent', disabled: false },
  render: (args) => (
    <table>
      <tbody>
        <tr>
          <TableCell {...args} />
        </tr>
      </tbody>
    </table>
  ),
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
  render: (args) => (
    <table>
      <tbody>
        <tr>
          <TableCell {...args} />
        </tr>
      </tbody>
    </table>
  ),
};
