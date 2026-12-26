import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case studies: one Markdown file per project in src/content/work/.
 * The file name becomes the URL: src/content/work/my-project.md → /work/my-project
 */
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      /** What it was, in one line. Shown on the home card and at the top of the case study. */
      summary: z.string().min(1),
      role: z.string().min(1),
      /** Free text, e.g. "3 months, 2025". */
      timeline: z.string().min(1),
      tools: z.array(z.string().min(1)).min(1),
      /** Result in 1-2 lines. Never invent metrics: if there are no numbers, say what was learned. */
      result: z.string().min(1),
      /**
       * Cover image, stored next to the Markdown file. Alt text is required.
       * Optional for now so drafts can exist without an image.
       * TODO: make required once every case study has a cover.
       */
      cover: z
        .object({
          src: image(),
          alt: z.string().min(1),
        })
        .optional(),
      /** Sort order on the home page, lowest first. */
      order: z.number().int().positive(),
    }),
});

export const collections = { work };
