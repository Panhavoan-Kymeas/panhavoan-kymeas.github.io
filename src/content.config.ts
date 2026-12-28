// Content collections: Astro reads the Markdown files below, checks their
// frontmatter against these schemas at build time, and gives you typed data
// through getCollection('projects') / getCollection('blog').
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  // Every .md or .mdx file in src/content/projects/ becomes one project (.mdx can use components).
  // Its id (used in the URL) is the file name without the extension.
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().int(), // sort order on the home page and /projects
    featured: z.boolean().default(false), // shown on the home page
    role: z.string(), // "Personal project", "University project"…
    timeline: z.string(), // "Nov – Dec 2026"
    stack: z.array(z.string()),
    platform: z.string().optional(), // e.g. "Android"
    status: z.string().optional(), // e.g. "Runs locally"
    aiAssisted: z.string().optional(), // a few words, e.g. "With Claude"
    // All links are optional; leave one out to hide it.
    links: z
      .object({
        source: z.string().optional(),
        demo: z.string().optional(),
        docs: z.string().optional(),
      })
      .default({}),
    // What the pictures show: a website or a phone app. Sets their frame and how many fit in a row.
    device: z.enum(['browser', 'phone']).default('browser'),
    // Pictures. Paths are relative to the project file.
    cover: z.array(z.object({ src: image(), alt: z.string() })).min(1), // in the project list: one, or two for a phone app
    screenshots: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]), // top of the project page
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
