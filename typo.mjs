import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Typographie française appliquée au HTML généré : espaces insécables et apostrophes.
const skip = /(<(script|style|code|pre)\b[\s\S]*?<\/\2>|<[^>]*>)/i;

const fix = (text) =>
  text
    .replace(/ ([;?!])/g, '\u202f$1')
    .replace(/ ([:»])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/(\p{L})(?:'|&#39;)(?=\p{L})/gu, '$1’');

export default function typo() {
  return {
    name: 'typo-fr',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        for (const file of await readdir(root, { recursive: true })) {
          if (!file.endsWith('.html')) continue;
          const parts = (await readFile(root + file, 'utf8')).split(skip);
          // split() renvoie : texte, balise, nom capturé, texte, ...
          const out = parts.map((p, i) => (i % 3 === 0 ? fix(p) : i % 3 === 1 ? p : ''));
          await writeFile(root + file, out.join(''));
        }
      },
    },
  };
}
