import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const pageNames = ['index', 'blog', 'signin', 'signup', 'admin'];

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [
    react(),
    {
      name: 'portfolio-static-pages',
      apply: 'serve',
      async transformIndexHtml(html, { server }) {
        const { prerenderPage } = await server.ssrLoadModule('/src/prerender.jsx');
        return prerenderPage(html);
      },
    },
  ],
  build: {
    rolldownOptions: isSsrBuild ? {} : {
      input: Object.fromEntries(pageNames.map(name => [name, resolve(import.meta.dirname, `${name}.html`)])),
    },
  },
}));
