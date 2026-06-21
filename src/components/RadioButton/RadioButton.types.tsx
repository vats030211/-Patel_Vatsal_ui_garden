export interface RadioButtonProps {
  /** Text label next to the radio input */
  label: string;
  /** Name attribute used to group radio buttons */
  name: string;
  /** Whether this radio button is selected */
  checked?: boolean;
  /** Change handler */
  onChange?: () => void;
  /** Disables (greys out) the radio button */
  disabled?: boolean;
  /** Background color of the radio button wrapper */
  backgroundColor?: string;
}
