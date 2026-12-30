import { readFile, writeFile } from 'node:fs/promises';
import { paths, render } from '../node_modules/.portfolio-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
for (const path of paths) {
  const { head, body } = render(path);
  const html = template
    .replace('<!-- page metadata -->', () => head)
    .replace('<!-- page content -->', () => body);
  const name = path.slice(1) || 'index';
  await writeFile('dist/' + name + '.html', html);
}
