import React from 'react';
import styled from 'styled-components';
import { HeroImageProps } from './HeroImage.types';

const HeroWrapper = styled.div<{ src: string; disabled?: boolean }>`
  position: relative;
  width: 100%;
  min-height: 320px;
  background-image: url(${({ src }) => src});
  background-size: cover;
  background-position: center;
  border-radius: 8px;
  overflow: hidden;
  filter: ${({ disabled }) => (disabled ? 'grayscale(100%)' : 'none')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.7 : 1)};

  @media (max-width: 480px) {
    min-height: 200px;
  }
`;

const Overlay = styled.div<{ backgroundColor?: string; disabled?: boolean }>`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 24px;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || 'rgba(0, 0, 0, 0.4)'};
`;

const Title = styled.h1`
  color: #ffffff;
  font-size: 2rem;
  margin: 0 0 8px 0;

  @media (max-width: 480px) {
    font-size: 1.4rem;
  }
`;

const Subtitle = styled.p`
  color: #f3f4f6;
  font-size: 1.1rem;
  margin: 0;

  @media (max-width: 480px) {
    font-size: 0.95rem;
  }
`;

const HeroImage: React.FC<HeroImageProps> = ({
  src,
  alt,
  title,
  subtitle,
  disabled = false,
  backgroundColor,
}) => {
  return (
    <HeroWrapper
      src={src}
      disabled={disabled}
      role="img"
      aria-label={alt}
      data-testid="hero-image"
      aria-disabled={disabled}
    >
      <Overlay backgroundColor={backgroundColor} disabled={disabled} data-testid="hero-overlay">
        <Title>{title}</Title>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </Overlay>
    </HeroWrapper>
  );
};

export default HeroImage;
