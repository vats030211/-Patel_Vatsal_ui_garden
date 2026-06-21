export interface DropdownOption {
  label: string;
  value: string;
}

export interface DropdownProps {
  /** List of selectable options */
  options: DropdownOption[];
  /** Currently selected value */
  value?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Disables (greys out) the dropdown */
  disabled?: boolean;
  /** Background color of the dropdown */
  backgroundColor?: string;
}
