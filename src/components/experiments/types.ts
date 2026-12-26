import type { ImageMetadata } from 'astro';

/** Every experiment is labeled honestly as one of these. */
export type ExperimentKind = 'concept' | 'side-project';

export const kindLabels: Record<ExperimentKind, string> = {
  concept: 'Concept',
  'side-project': 'Side project',
};

export interface Experiment {
  title: string;
  /** One line: what it is and why it exists. */
  description: string;
  kind: ExperimentKind;
  /** e.g. '2026'. */
  year?: string;
  /** Live site, prototype or write-up. Without it the card isn't a link. */
  href?: string;
  /** Import from src/assets/experiments/ so Astro can optimize it. */
  image?: { src: ImageMetadata; alt: string };
  /** Drafts show in `astro dev` only, never in production builds. */
  draft?: boolean;
}
