// Run with Node after changing scripts or CSS. Use --check for validation only.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
for (const page of ['index.html', 'passport.html']) {
  const file = new URL(page, root);
  const html = readFileSync(file, 'utf8');
  const updated = html.replace(/(src|href)="([\w.-]+\.(?:css|js))(?:\?v=\w+)?"(?: integrity="[^"]*")?/g,
    (_, attr, name) => {
      const data = readFileSync(new URL(name, root));
      const version = createHash('sha256').update(data).digest('hex').slice(0, 12);
      const digest = createHash('sha384').update(data).digest('base64');
      return `${attr}="${name}?v=${version}" integrity="sha384-${digest}"`;
    });
  if (updated !== html) {
    if (process.argv.includes('--check')) throw new Error(`Stale integrity metadata in ${page}`);
    writeFileSync(file, updated);
  }
}
