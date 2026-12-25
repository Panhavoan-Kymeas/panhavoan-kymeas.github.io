// Content collections: Astro reads the Markdown files below, checks their
// frontmatter against these schemas at build time, and gives you typed data
// through getCollection('projects') / getCollection('blog').
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { iconNames } from './lib/icons';

const projects = defineCollection({
  // Every .md or .mdx file in src/content/projects/ becomes one project (.mdx can use components).
  // Its id (used in the URL) is the file name without the extension.
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().int(), // sort order in the sidebar and on the home page
    featured: z.boolean().default(false), // shown on the home page
    icon: z.enum(iconNames).default('server'), // icon from src/lib/icons.ts
    status: z.string().optional(), // e.g. "In production", shown in the facts strip
    aiAssisted: z.string().optional(), // a few words, e.g. "With Claude", shown in the facts strip
    role: z.string(),
    timeline: z.string(),
    stack: z.array(z.string()),
    // All links are optional; leave one out or set it to "" to hide it.
    links: z
      .object({
        source: z.string().optional(),
        demo: z.string().optional(),
        docs: z.string().optional(),
      })
      .default({}),
    architecture: z.array(z.string()).default([]),
    highlight: z.number().int().optional(), // index of the node to highlight
    caption: z.string().optional(), // one line under the diagram
    // Small demo on the right of the project card: who asked, and what they got.
    example: z
      .object({
        label: z.string(),
        rows: z.array(z.object({ name: z.string(), result: z.string(), ok: z.boolean() })),
      })
      .optional(),
    // Pictures of the app, shown under the facts. Paths are relative to the project file.
    screenshots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    metrics: z
      .array(
        z.object({
          label: z.string(), // "p95 latency"
          value: z.string(), // "120 ms"
          change: z.string().optional(), // "from 800 ms", shown in a green pill
          direction: z.enum(['up', 'down']).optional(), // arrow in the pill
        }),
      )
      .default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(), // used in lists, RSS and SEO
    date: z.coerce.date(), // "2026-11-20" becomes a Date
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false), // drafts are hidden in production builds
  }),
});

export const collections = { projects, blog };
