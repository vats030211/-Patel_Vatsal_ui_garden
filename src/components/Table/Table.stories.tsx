import type { Meta, StoryObj } from '@storybook/react';
import Table from './Table';
import TableHeader from '../TableHeader/TableHeader';
import TableRow from '../TableRow/TableRow';
import TableCell from '../TableCell/TableCell';
import TableFooter from '../TableFooter/TableFooter';

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Default: Story = {
  args: {
    backgroundColor: '#ffffff',
    disabled: false,
    children: (
      <>
        <TableHeader columns={['Name', 'Role', 'Status']} />
        <tbody>
          <TableRow>
            <TableCell content="Jane Doe" />
            <TableCell content="Developer" />
            <TableCell content="Active" />
          </TableRow>
          <TableRow>
            <TableCell content="John Smith" />
            <TableCell content="Designer" />
            <TableCell content="Active" />
          </TableRow>
        </tbody>
        <TableFooter content="2 rows" />
      </>
    ),
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
};
