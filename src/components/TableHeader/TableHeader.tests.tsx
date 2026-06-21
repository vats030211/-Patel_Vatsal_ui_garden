import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import TableHeader from './TableHeader';

describe('TableHeader', () => {
  it('is visible on the screen', () => {
    render(
      <table>
        <TableHeader columns={['Name', 'Role']} />
      </table>
    );
    expect(screen.getByTestId('table-header')).toBeVisible();
    expect(screen.getByText('Name')).toBeInTheDocument();
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <table>
        <TableHeader columns={['Name']} backgroundColor="#f3f4f6" disabled={false} />
      </table>
    );
    expect(screen.getByTestId('table-header')).toHaveStyleRule('background-color', '#f3f4f6');

    rerender(
      <table>
        <TableHeader columns={['Name']} backgroundColor="#f3f4f6" disabled />
      </table>
    );
    expect(screen.getByTestId('table-header')).toHaveStyleRule('background-color', '#cccccc');
  });
});
