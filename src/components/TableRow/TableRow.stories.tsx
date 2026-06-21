import type { Meta, StoryObj } from '@storybook/react';
import TableRow from './TableRow';
import TableCell from '../TableCell/TableCell';

const meta: Meta<typeof TableRow> = {
  title: 'Components/Table/TableRow',
  component: TableRow,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof TableRow>;

export const Default: Story = {
  args: { backgroundColor: '#ffffff', disabled: false },
  render: (args) => (
    <table>
      <tbody>
        <TableRow {...args}>
          <TableCell content="Jane Doe" />
          <TableCell content="Developer" />
        </TableRow>
      </tbody>
    </table>
  ),
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
  render: (args) => (
    <table>
      <tbody>
        <TableRow {...args}>
          <TableCell content="Jane Doe" />
          <TableCell content="Developer" />
        </TableRow>
      </tbody>
    </table>
  ),
};
