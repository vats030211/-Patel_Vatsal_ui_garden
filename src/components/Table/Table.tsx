import React from 'react';
import styled from 'styled-components';
import { TableProps } from './Table.types';

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const StyledTable = styled.table<{ backgroundColor?: string; disabled?: boolean }>`
  width: 100%;
  border-collapse: collapse;
  font-family: inherit;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || '#ffffff'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`;

const Table: React.FC<TableProps> = ({ children, disabled = false, backgroundColor }) => {
  return (
    <TableWrapper>
      <StyledTable
        backgroundColor={backgroundColor}
        disabled={disabled}
        data-testid="table"
        aria-disabled={disabled}
      >
        {children}
      </StyledTable>
    </TableWrapper>
  );
};

export default Table;
