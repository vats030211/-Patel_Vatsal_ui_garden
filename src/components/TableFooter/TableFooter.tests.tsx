import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import TableFooter from './TableFooter';

describe('TableFooter', () => {
  it('is visible on the screen', () => {
    render(
      <table>
        <TableFooter content="2 rows" />
      </table>
    );
    const footer = screen.getByTestId('table-footer');
    expect(footer).toBeVisible();
    expect(footer).toHaveTextContent('2 rows');
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <table>
        <TableFooter content="2 rows" backgroundColor="#f3f4f6" disabled={false} />
      </table>
    );
    expect(screen.getByTestId('table-footer')).toHaveStyleRule('background-color', '#f3f4f6');

    rerender(
      <table>
        <TableFooter content="2 rows" backgroundColor="#f3f4f6" disabled />
      </table>
    );
    expect(screen.getByTestId('table-footer')).toHaveStyleRule('background-color', '#cccccc');
  });
});
