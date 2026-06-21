import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import RadioButton from './RadioButton';

describe('RadioButton', () => {
  it('is visible on the screen', () => {
    render(<RadioButton label="Option A" name="group1" />);
    const radio = screen.getByTestId('radio-button');
    expect(radio).toBeVisible();
    expect(radio).toHaveTextContent('Option A');
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <RadioButton label="Option A" name="group1" backgroundColor="#eeeeee" disabled={false} />
    );
    expect(screen.getByTestId('radio-button')).toHaveStyleRule('background-color', '#eeeeee');

    rerender(
      <RadioButton label="Option A" name="group1" backgroundColor="#eeeeee" disabled />
    );
    expect(screen.getByTestId('radio-button')).toHaveStyleRule('background-color', '#cccccc');
  });
});
