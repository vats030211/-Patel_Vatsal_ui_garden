import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Dropdown from './Dropdown';

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
];

describe('Dropdown', () => {
  it('is visible on the screen', () => {
    render(<Dropdown options={options} value="1" />);
    expect(screen.getByTestId('dropdown')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <Dropdown options={options} value="1" backgroundColor="#ffffff" disabled={false} />
    );
    expect(screen.getByTestId('dropdown')).toHaveStyleRule('background-color', '#ffffff');

    rerender(
      <Dropdown options={options} value="1" backgroundColor="#ffffff" disabled />
    );
    expect(screen.getByTestId('dropdown')).toHaveStyleRule('background-color', '#cccccc');
  });
});
