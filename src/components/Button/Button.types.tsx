import { ReactNode } from 'react';

export interface ButtonProps {
  /** Text displayed inside the button */
  label: string;
  /** Click handler */
  onClick?: () => void;
  /** Disables the button and greys it out */
  disabled?: boolean;
  /** Background color of the button */
  backgroundColor?: string;
  /** Optional icon or node rendered before the label */
  children?: ReactNode;
}
