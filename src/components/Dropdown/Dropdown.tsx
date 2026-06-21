import React from 'react';
import styled from 'styled-components';
import { DropdownProps } from './Dropdown.types';

const StyledSelect = styled.select<{ backgroundColor?: string; disabled?: boolean }>`
  width: 100%;
  max-width: 280px;
  padding: 10px 12px;
  font-size: 1rem;
  font-family: inherit;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || '#ffffff'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

  @media (max-width: 480px) {
    max-width: 100%;
  }
`;

const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  onChange,
  disabled = false,
  backgroundColor,
}) => {
  return (
    <StyledSelect
      value={value}
      onChange={(e) => onChange && onChange(e.target.value)}
      disabled={disabled}
      backgroundColor={backgroundColor}
      data-testid="dropdown"
      aria-disabled={disabled}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </StyledSelect>
  );
};

export default Dropdown;
