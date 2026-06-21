import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Table from './Table';

describe('Table', () => {
  it('is visible on the screen', () => {
    render(
      <Table>
        <tbody>
          <tr>
            <td>cell</td>
          </tr>
        </tbody>
      </Table>
    );
    expect(screen.getByTestId('table')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <Table backgroundColor="#ffffff" disabled={false}>
        <tbody>
          <tr>
            <td>cell</td>
          </tr>
        </tbody>
      </Table>
    );
    expect(screen.getByTestId('table')).toHaveStyleRule('background-color', '#ffffff');

    rerender(
      <Table backgroundColor="#ffffff" disabled>
        <tbody>
          <tr>
            <td>cell</td>
          </tr>
        </tbody>
      </Table>
    );
    expect(screen.getByTestId('table')).toHaveStyleRule('background-color', '#cccccc');
  });
});
