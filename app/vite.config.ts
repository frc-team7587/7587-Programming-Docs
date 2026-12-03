import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';

const mdxCompiler = mdx({ include: /\.mdx$/ });

// Compile MDX before React's Babel plugin. Raw imports are used for sidebar titles.
const mdxPlugin: Plugin = {
  ...mdxCompiler,
  enforce: 'pre',
  transform(source, id) {
    if (id.includes('?raw')) return;
    return mdxCompiler.transform(source, id);
  },
};

export default defineConfig({
  plugins: [mdxPlugin, react({ include: /\.(mdx|js|jsx|ts|tsx)$/ })],
});
