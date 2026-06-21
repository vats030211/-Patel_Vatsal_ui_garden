import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import TableCell from './TableCell';

describe('TableCell', () => {
  it('is visible on the screen', () => {
    render(
      <table>
        <tbody>
          <tr>
            <TableCell content="Jane Doe" />
          </tr>
        </tbody>
      </table>
    );
    const cell = screen.getByTestId('table-cell');
    expect(cell).toBeVisible();
    expect(cell).toHaveTextContent('Jane Doe');
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <table>
        <tbody>
          <tr>
            <TableCell content="Jane Doe" backgroundColor="#ffffff" disabled={false} />
          </tr>
        </tbody>
      </table>
    );
    expect(screen.getByTestId('table-cell')).toHaveStyleRule('background-color', '#ffffff');

    rerender(
      <table>
        <tbody>
          <tr>
            <TableCell content="Jane Doe" backgroundColor="#ffffff" disabled />
          </tr>
        </tbody>
      </table>
    );
    expect(screen.getByTestId('table-cell')).toHaveStyleRule('background-color', '#cccccc');
  });
});
