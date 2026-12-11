import { cp, readFile, writeFile } from 'node:fs/promises';
import { prerenderPage } from '../node_modules/.cache/portfolio-ssr/prerender.js';

await Promise.all([
  cp('images', 'dist/images', { recursive: true }),
  cp('src/runtime/light-rays.LICENSE.md', 'dist/light-rays.LICENSE.md'),
  ...['index', 'blog', 'signin', 'signup', 'admin'].map(async name => {
    const file = `dist/${name}.html`;
    const html = await readFile(file, 'utf8');
    const rendered = prerenderPage(html);
    if (rendered === html) throw new Error(`Missing React mount point in ${file}`);
    await writeFile(file, rendered);
  }),
]);
