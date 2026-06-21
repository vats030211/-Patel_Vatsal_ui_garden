import React from 'react';
import styled from 'styled-components';
import { RadioButtonProps } from './RadioButton.types';

const StyledWrapper = styled.label<{ backgroundColor?: string; disabled?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 4px;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || 'transparent'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

  input {
    cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  }
`;

const RadioButton: React.FC<RadioButtonProps> = ({
  label,
  name,
  checked = false,
  onChange,
  disabled = false,
  backgroundColor,
}) => {
  return (
    <StyledWrapper
      backgroundColor={backgroundColor}
      disabled={disabled}
      data-testid="radio-button"
      aria-disabled={disabled}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={disabled ? undefined : onChange}
        disabled={disabled}
      />
      {label}
    </StyledWrapper>
  );
};

export default RadioButton;
