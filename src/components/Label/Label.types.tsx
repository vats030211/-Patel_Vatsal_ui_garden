export interface LabelProps {
  /** Text displayed by the label */
  text: string;
  /** id of the form element this label describes */
  htmlFor?: string;
  /** Disables (greys out) the label */
  disabled?: boolean;
  /** Background color of the label */
  backgroundColor?: string;
}
