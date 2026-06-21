import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import TableRow from './TableRow';

describe('TableRow', () => {
  it('is visible on the screen', () => {
    render(
      <table>
        <tbody>
          <TableRow>
            <td>cell</td>
          </TableRow>
        </tbody>
      </table>
    );
    expect(screen.getByTestId('table-row')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <table>
        <tbody>
          <TableRow backgroundColor="#ffffff" disabled={false}>
            <td>cell</td>
          </TableRow>
        </tbody>
      </table>
    );
    expect(screen.getByTestId('table-row')).toHaveStyleRule('background-color', '#ffffff');

    rerender(
      <table>
        <tbody>
          <TableRow backgroundColor="#ffffff" disabled>
            <td>cell</td>
          </TableRow>
        </tbody>
      </table>
    );
    expect(screen.getByTestId('table-row')).toHaveStyleRule('background-color', '#cccccc');
  });
});
