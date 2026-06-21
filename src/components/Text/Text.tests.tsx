import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Text from './Text';

describe('Text', () => {
  it('is visible on the screen', () => {
    render(<Text content="Hello world" />);
    const text = screen.getByTestId('text');
    expect(text).toBeVisible();
    expect(text).toHaveTextContent('Hello world');
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <Text content="Hello world" backgroundColor="#eeeeee" disabled={false} />
    );
    expect(screen.getByTestId('text')).toHaveStyleRule('background-color', '#eeeeee');

    rerender(<Text content="Hello world" backgroundColor="#eeeeee" disabled />);
    expect(screen.getByTestId('text')).toHaveStyleRule('background-color', '#cccccc');
  });
});
