import React from 'react';
import styled from 'styled-components';
import { LabelProps } from './Label.types';

const StyledLabel = styled.label<{ backgroundColor?: string; disabled?: boolean }>`
  display: inline-block;
  font-size: 0.95rem;
  font-family: inherit;
  padding: 6px 10px;
  border-radius: 4px;
  width: fit-content;
  max-width: 100%;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || 'transparent'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`;

const Label: React.FC<LabelProps> = ({
  text,
  htmlFor,
  disabled = false,
  backgroundColor,
}) => {
  return (
    <StyledLabel
      htmlFor={htmlFor}
      backgroundColor={backgroundColor}
      disabled={disabled}
      data-testid="label"
      aria-disabled={disabled}
    >
      {text}
    </StyledLabel>
  );
};

export default Label;
