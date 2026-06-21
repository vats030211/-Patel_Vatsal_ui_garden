import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Card from './Card';

describe('Card', () => {
  it('is visible on the screen', () => {
    render(<Card title="Component Library" content="A set of UI building blocks." />);
    const card = screen.getByTestId('card');
    expect(card).toBeVisible();
    expect(screen.getByText('Component Library')).toBeInTheDocument();
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <Card
        title="Component Library"
        content="A set of UI building blocks."
        backgroundColor="#ffffff"
        disabled={false}
      />
    );
    expect(screen.getByTestId('card')).toHaveStyleRule('background-color', '#ffffff');

    rerender(
      <Card
        title="Component Library"
        content="A set of UI building blocks."
        backgroundColor="#ffffff"
        disabled
      />
    );
    expect(screen.getByTestId('card')).toHaveStyleRule('background-color', '#cccccc');
  });
});
