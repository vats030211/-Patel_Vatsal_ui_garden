import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Label from './Label';

describe('Label', () => {
  it('is visible on the screen', () => {
    render(<Label text="Username" />);
    const label = screen.getByTestId('label');
    expect(label).toBeVisible();
    expect(label).toHaveTextContent('Username');
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <Label text="Username" backgroundColor="#f3f4f6" disabled={false} />
    );
    expect(screen.getByTestId('label')).toHaveStyleRule('background-color', '#f3f4f6');

    rerender(<Label text="Username" backgroundColor="#f3f4f6" disabled />);
    expect(screen.getByTestId('label')).toHaveStyleRule('background-color', '#cccccc');
    expect(screen.getByTestId('label')).toHaveStyleRule('cursor', 'not-allowed');
  });
});
