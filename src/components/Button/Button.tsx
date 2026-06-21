import React from 'react';
import styled from 'styled-components';
import { ButtonProps } from './Button.types';

const StyledButton = styled.button<{ backgroundColor?: string; disabled?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  font-size: 1rem;
  font-family: inherit;
  border: none;
  border-radius: 6px;
  width: 100%;
  max-width: 240px;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || '#3b82f6'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#ffffff')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
  transition: background-color 0.2s ease, opacity 0.2s ease;

  &:hover {
    background-color: ${({ backgroundColor, disabled }) =>
      disabled ? '#cccccc' : backgroundColor || '#2563eb'};
  }

  @media (max-width: 480px) {
    max-width: 100%;
    padding: 12px 16px;
  }
`;

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  disabled = false,
  backgroundColor,
  children,
}) => {
  return (
    <StyledButton
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      backgroundColor={backgroundColor}
      data-testid="button"
      aria-disabled={disabled}
    >
      {children}
      {label}
    </StyledButton>
  );
};

export default Button;
