// Files in src/pages that export GET become endpoints: this one is built to /rss.xml.
import rss from '@astrojs/rss';
import { site } from '../data/site';
import { getPosts } from '../lib/content';

/** @param {import('astro').APIContext} context */
export async function GET(context) {
  const posts = await getPosts(); // newest first, no drafts in production
  return rss({
    title: `${site.name} — Writing`,
    description: site.description,
    site: context.site ?? 'https://example.com', // the `site` value from astro.config.mjs
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/writing/${post.id}/`,
      categories: post.data.tags,
    })),
  });
}
