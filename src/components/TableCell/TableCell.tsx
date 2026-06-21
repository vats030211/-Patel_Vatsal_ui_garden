import React from 'react';
import styled from 'styled-components';
import { TableCellProps } from './TableCell.types';

const StyledTd = styled.td<{ backgroundColor?: string; disabled?: boolean }>`
  padding: 10px 12px;
  border-bottom: 1px solid #e5e7eb;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || 'transparent'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`;

const TableCell: React.FC<TableCellProps> = ({ content, disabled = false, backgroundColor }) => {
  return (
    <StyledTd
      backgroundColor={backgroundColor}
      disabled={disabled}
      data-testid="table-cell"
      aria-disabled={disabled}
    >
      {content}
    </StyledTd>
  );
};

export default TableCell;
