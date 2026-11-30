import { defineConfig } from 'astro/config';
import rehypeMermaid from 'rehype-mermaid';

const site = process.env.SITE_URL || 'https://boto-exe.github.io';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { theme: 'github-dark-default', wrap: false },
    rehypePlugins: [
      [rehypeMermaid, { strategy: 'img-svg', dark: true }],
    ],
  },
});