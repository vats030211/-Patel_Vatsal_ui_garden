import React from 'react';
import styled from 'styled-components';
import { TableFooterProps } from './TableFooter.types';

const StyledTFoot = styled.tfoot<{ backgroundColor?: string; disabled?: boolean }>`
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || '#f3f4f6'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

  td {
    padding: 10px 12px;
    font-weight: 600;
    border-top: 2px solid #d1d5db;
  }
`;

const TableFooter: React.FC<TableFooterProps> = ({
  content,
  disabled = false,
  backgroundColor,
}) => {
  return (
    <StyledTFoot
      backgroundColor={backgroundColor}
      disabled={disabled}
      data-testid="table-footer"
      aria-disabled={disabled}
    >
      <tr>
        <td colSpan={100}>{content}</td>
      </tr>
    </StyledTFoot>
  );
};

export default TableFooter;
