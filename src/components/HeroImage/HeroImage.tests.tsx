import React from 'react';
import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import HeroImage from './HeroImage';

describe('HeroImage', () => {
  it('is visible on the screen', () => {
    render(
      <HeroImage src="https://placehold.co/1200x500" alt="Hero banner" title="Welcome" />
    );
    expect(screen.getByTestId('hero-image')).toBeVisible();
    expect(screen.getByText('Welcome')).toBeInTheDocument();
  });

  it('changes background color when disabled', () => {
    const { rerender } = render(
      <HeroImage
        src="https://placehold.co/1200x500"
        alt="Hero banner"
        title="Welcome"
        backgroundColor="rgba(0,0,0,0.4)"
        disabled={false}
      />
    );
    expect(screen.getByTestId('hero-overlay')).toHaveStyleRule(
      'background-color',
      'rgba(0,0,0,0.4)'
    );

    rerender(
      <HeroImage
        src="https://placehold.co/1200x500"
        alt="Hero banner"
        title="Welcome"
        backgroundColor="rgba(0,0,0,0.4)"
        disabled
      />
    );
    expect(screen.getByTestId('hero-overlay')).toHaveStyleRule('background-color', '#cccccc');
  });
});
