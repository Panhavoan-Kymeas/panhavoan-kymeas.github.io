// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * Shiki transformer: wraps every Markdown code block in a frame with a header
 * showing the file name (```go title="main.go") or else the language, plus a
 * Copy button. The button stays hidden until CopyButtons.astro's script runs.
 * @type {import('shiki').ShikiTransformer}
 */
const codeHeader = {
  name: 'code-header',
  root(root) {
    const pre = root.children.find((node) => node.type === 'element' && node.tagName === 'pre');
    if (!pre) return;
    const raw = this.options.meta?.__raw ?? '';
    const title = raw.match(/title="([^"]+)"/)?.[1];
    const lang = this.options.lang;
    const label = title ?? (lang && !['plaintext', 'text', 'txt'].includes(lang) ? lang : '');
    /** Small helpers that build HAST (HTML syntax tree) nodes. */
    /** @param {string} tagName @param {Record<string, any>} properties @param {any[]} children @returns {any} */
    const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
    /** @param {string} value @returns {any} */
    const text = (value) => ({ type: 'text', value });

    const header = el('div', { className: ['code-header'] }, [
      el('span', { className: ['code-icon'], ariaHidden: 'true' }),
      el('span', { className: ['code-title'] }, [text(label)]),
      el('button', { type: 'button', className: ['code-copy'], dataCopy: '', hidden: true }, [
        el('span', { dataCopyLabel: '' }, [text('Copy')]),
      ]),
    ]);
    root.children = [el('div', { className: ['code-block'] }, [header, pre])];
  },
};

export default defineConfig({
  // The live address. Change it if you move to your own domain. Astro uses it for canonical URLs,
  // Open Graph tags, the sitemap and the RSS feed.
  site: 'https://panhavoan-kymeas.github.io',

  // Integrations add features to Astro: MDX lets posts use components,
  // sitemap writes /sitemap-index.xml at build time.
  integrations: [mdx(), sitemap()],

  markdown: {
    shikiConfig: {
      // Astro highlights code at build time with Shiki (no client JS).
      // Two themes are emitted as CSS variables; global.css picks one
      // based on <html data-theme="...">. Code blocks sit on a dark
      // background in both site themes (as in the design), so both are dark themes.
      themes: { light: 'github-dark', dark: 'github-dark-dimmed' },
      defaultColor: false,
      wrap: false,
      transformers: [codeHeader],
    },
  },
});
