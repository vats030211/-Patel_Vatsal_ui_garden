import React from 'react';
import styled from 'styled-components';
import { TableHeaderProps } from './TableHeader.types';

const StyledTHead = styled.thead<{ backgroundColor?: string; disabled?: boolean }>`
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || '#f3f4f6'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

  th {
    text-align: left;
    padding: 10px 12px;
    font-weight: 600;
    border-bottom: 2px solid #d1d5db;
  }
`;

const TableHeader: React.FC<TableHeaderProps> = ({
  columns,
  disabled = false,
  backgroundColor,
}) => {
  return (
    <StyledTHead
      backgroundColor={backgroundColor}
      disabled={disabled}
      data-testid="table-header"
      aria-disabled={disabled}
    >
      <tr>
        {columns.map((col) => (
          <th key={col}>{col}</th>
        ))}
      </tr>
    </StyledTHead>
  );
};

export default TableHeader;
