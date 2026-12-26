import type { ImageMetadata } from 'astro';

export interface AboutPhoto {
  /** Import from src/assets/ so Astro can optimize it. */
  src: ImageMetadata;
  /** Describe the photo, e.g. "Tetiana smiling, outdoors". */
  alt: string;
}

export interface StackTool {
  name: string;
  /** Logo as an imported image (SVG or PNG in src/assets/stack/). Without one, only the name shows. */
  icon?: ImageMetadata;
}
