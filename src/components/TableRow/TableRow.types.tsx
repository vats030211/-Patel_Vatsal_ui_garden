import { ReactNode } from 'react';

export interface TableRowProps {
  /** TableCell components rendered within this row */
  children: ReactNode;
  /** Disables (greys out) the row */
  disabled?: boolean;
  /** Background color of the row */
  backgroundColor?: string;
}
