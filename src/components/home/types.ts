import type { ImageMetadata } from 'astro';

/** What a home page card needs to know about a case study. */
export interface CaseStudySummary {
  /** Used for the link: /work/[slug] */
  slug: string;
  title: string;
  /** One line, always visible (never only on hover). */
  description: string;
  role: string;
  image?: {
    src: ImageMetadata;
    alt: string;
  };
}
