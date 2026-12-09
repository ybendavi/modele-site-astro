// Typographie française, appliquée aux pages construites (dist/**/*.html) à la fin de `npm run build` :
// espaces insécables avant : ; ! ? » et après «, entre un nombre et son unité, et apostrophes courbes.
// Un signe de ponctuation ne se retrouve donc jamais seul en début de ligne.
// Les balises, les attributs, <title>, <script>, <style>, <pre> et <code> ne sont pas touchés.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const NBSP = '\u00a0';
const FINE = '\u202f';
const OPEN = /^<(script|style|pre|code|textarea|title)[\s>]/i;
const CLOSE = /^<\/(script|style|pre|code|textarea|title)>/i;

export function typoFr(html) {
  let skip = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        if (OPEN.test(part)) skip += 1;
        else if (CLOSE.test(part) && skip > 0) skip -= 1;
        return part;
      }
      if (skip) return part;
      return part
        .replace(/(\p{L})(?:'|&#39;|&#x27;)(?=\p{L}|«)/gu, '$1’')
        .replace(/ ([;!?])/g, `${FINE}$1`)
        .replace(/ :(?=\s|$)/g, `${NBSP}:`)
        .replace(/« /g, `«${NBSP}`)
        .replace(/ »/g, `${NBSP}»`)
        .replace(/(\d) (?=[\p{L}%€])/gu, `$1${NBSP}`)
        .replace(/(\d\u00a0h) (?=\d)/g, `$1${NBSP}`);
    })
    .join('');
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

export default function typoFrIntegration() {
  return {
    name: 'typo-fr',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        for (const file of await walk(fileURLToPath(dir))) {
          const html = await readFile(file, 'utf8');
          const fixed = typoFr(html);
          if (fixed !== html) await writeFile(file, fixed);
        }
      },
    },
  };
}
