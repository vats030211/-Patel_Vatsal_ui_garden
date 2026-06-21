import { ReactNode } from 'react';

export interface TableProps {
  /** Table content - typically TableHeader, TableRow(s), and TableFooter */
  children: ReactNode;
  /** Disables (greys out) the table */
  disabled?: boolean;
  /** Background color of the table */
  backgroundColor?: string;
}
