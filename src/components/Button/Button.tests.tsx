import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Button from './Button';

describe('Button', () => {
  it('is visible on the screen', () => {
    render(<Button label="Submit" />);
    const button = screen.getByTestId('button');
    expect(button).toBeVisible();
    expect(button).toHaveTextContent('Submit');
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <Button label="Submit" backgroundColor="#3b82f6" disabled={false} />
    );
    const enabledButton = screen.getByTestId('button');
    expect(enabledButton).toHaveStyleRule('background-color', '#3b82f6');

    rerender(<Button label="Submit" backgroundColor="#3b82f6" disabled />);
    const disabledButton = screen.getByTestId('button');
    expect(disabledButton).toHaveStyleRule('background-color', '#cccccc');
    expect(disabledButton).toHaveStyleRule('cursor', 'not-allowed');
  });
});
