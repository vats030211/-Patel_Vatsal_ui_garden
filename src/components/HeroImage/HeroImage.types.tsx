export interface HeroImageProps {
  /** Background image source URL */
  src: string;
  /** Alt text for accessibility */
  alt: string;
  /** Headline title rendered over the image */
  title: string;
  /** Supporting subtitle text */
  subtitle?: string;
  /** Disables (greys out) the hero image */
  disabled?: boolean;
  /** Overlay background color */
  backgroundColor?: string;
}
