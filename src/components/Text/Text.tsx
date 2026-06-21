import React from 'react';
import styled from 'styled-components';
import { TextProps } from './Text.types';

const StyledText = styled.p<{ backgroundColor?: string; disabled?: boolean }>`
  font-size: 1rem;
  font-family: inherit;
  line-height: 1.5;
  padding: 8px 12px;
  border-radius: 4px;
  margin: 0;
  width: 100%;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || 'transparent'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const Text: React.FC<TextProps> = ({ content, disabled = false, backgroundColor }) => {
  return (
    <StyledText
      backgroundColor={backgroundColor}
      disabled={disabled}
      data-testid="text"
      aria-disabled={disabled}
    >
      {content}
    </StyledText>
  );
};

export default Text;
