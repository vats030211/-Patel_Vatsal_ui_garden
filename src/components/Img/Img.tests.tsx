import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Img from './Img';

describe('Img', () => {
  it('is visible on the screen', () => {
    render(<Img src="https://placehold.co/200x150" alt="Placeholder" />);
    expect(screen.getByTestId('img-wrapper')).toBeVisible();
    expect(screen.getByTestId('img')).toHaveAttribute('alt', 'Placeholder');
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <Img
        src="https://placehold.co/200x150"
        alt="Placeholder"
        backgroundColor="#ffffff"
        disabled={false}
      />
    );
    expect(screen.getByTestId('img-wrapper')).toHaveStyleRule('background-color', '#ffffff');

    rerender(
      <Img
        src="https://placehold.co/200x150"
        alt="Placeholder"
        backgroundColor="#ffffff"
        disabled
      />
    );
    expect(screen.getByTestId('img-wrapper')).toHaveStyleRule('background-color', '#cccccc');
  });
});
