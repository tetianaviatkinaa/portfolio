import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
  Case studies, one Markdown file per project in `src/content/work/`.
  The file name is the URL slug: `src/content/work/invoicing.md` → `/work/invoicing`.

  Structure (see CLAUDE.md, "Content rules"):
  - Frontmatter: summary, problem, 2-3 key decisions with tradeoffs, outcome.
  - Markdown body: the final design (prose + screens). Relative images in the body are
    optimized by Astro and get width/height attributes, so they don't shift the layout.
*/
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) => {
    const figure = z.object({
      src: image(),
      alt: z.string().min(1, 'Every image needs alt text.'),
      caption: z.string().optional(),
    });

    return z
      .object({
        // Summary
        title: z.string(),
        /** One-line description, also used for the meta description and the home card. */
        description: z.string(),
        /** Label concept and side projects honestly. */
        type: z.enum(['client', 'concept', 'side-project']),
        role: z.string(),
        timeline: z.string(),
        team: z.string().optional(),
        tools: z.array(z.string()).min(1),
        /** Result in 1-2 lines. Never invent metrics: state what was learned if there are no numbers. */
        result: z.string(),
        /** Required for published case studies; optional while `draft: true` (enforced below). */
        cover: figure.optional(),
        /** Position on the home page, lowest first. */
        order: z.number().int().positive(),

        // Sections. Prose fields accept several paragraphs separated by a blank line.
        problem: z.string(),
        decisions: z
          .array(
            z.object({
              title: z.string(),
              /** What you chose and why. */
              decision: z.string(),
              /** What you gave up, or the risk you accepted. */
              tradeoff: z.string(),
              image: figure.optional(),
            }),
          )
          .min(2, 'Show 2-3 key decisions.')
          .max(3, 'Show 2-3 key decisions.'),
        outcome: z.string(),

        /** Drafts render in `astro dev` only and are never built for production. */
        draft: z.boolean().default(false),
      })
      .refine((data) => data.draft || data.cover, {
        path: ['cover'],
        message: 'A cover image is required unless the case study is a draft (draft: true).',
      });
  },
});

export const collections = { work };
