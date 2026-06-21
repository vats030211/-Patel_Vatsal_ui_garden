import React from 'react';
import styled from 'styled-components';
import { ImgProps } from './Img.types';

const StyledImgWrapper = styled.div<{ backgroundColor?: string; disabled?: boolean }>`
  display: inline-block;
  padding: 4px;
  border-radius: 6px;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || 'transparent'};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

  img {
    display: block;
    max-width: 100%;
    height: auto;
    border-radius: 4px;
    filter: ${({ disabled }) => (disabled ? 'grayscale(100%)' : 'none')};
  }
`;

const Img: React.FC<ImgProps> = ({ src, alt, disabled = false, backgroundColor }) => {
  return (
    <StyledImgWrapper
      backgroundColor={backgroundColor}
      disabled={disabled}
      data-testid="img-wrapper"
      aria-disabled={disabled}
    >
      <img src={src} alt={alt} data-testid="img" />
    </StyledImgWrapper>
  );
};

export default Img;
