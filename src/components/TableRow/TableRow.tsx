import React from 'react';
import styled from 'styled-components';
import { TableRowProps } from './TableRow.types';

const StyledTr = styled.tr<{ backgroundColor?: string; disabled?: boolean }>`
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || '#ffffff'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

  &:nth-child(even) {
    background-color: ${({ backgroundColor, disabled }) =>
      disabled ? '#cccccc' : backgroundColor || '#f9fafb'};
  }
`;

const TableRow: React.FC<TableRowProps> = ({ children, disabled = false, backgroundColor }) => {
  return (
    <StyledTr
      backgroundColor={backgroundColor}
      disabled={disabled}
      data-testid="table-row"
      aria-disabled={disabled}
    >
      {children}
    </StyledTr>
  );
};

export default TableRow;
