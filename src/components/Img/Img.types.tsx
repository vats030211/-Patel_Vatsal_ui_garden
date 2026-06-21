export interface ImgProps {
  /** Image source URL */
  src: string;
  /** Alt text for accessibility */
  alt: string;
  /** Disables (greys out, desaturates) the image */
  disabled?: boolean;
  /** Background color behind the image */
  backgroundColor?: string;
}
