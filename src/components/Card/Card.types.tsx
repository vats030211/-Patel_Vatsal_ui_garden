export interface CardProps {
  /** Card heading */
  title: string;
  /** Card body text */
  content: string;
  /** Optional image source displayed at the top of the card */
  imageSrc?: string;
  /** Disables (greys out) the card */
  disabled?: boolean;
  /** Background color of the card */
  backgroundColor?: string;
}
