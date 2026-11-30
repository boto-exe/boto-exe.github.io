import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeMermaid from 'rehype-mermaid';

const site = process.env.SITE_URL || 'https://boto-exe.github.io';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
    shikiConfig: { theme: 'github-dark-default', wrap: false },
    processor: unified({
      rehypePlugins: [
        [rehypeMermaid, { strategy: 'img-svg', dark: true }],
      ],
    }),
  },
});