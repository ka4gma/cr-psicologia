// Compara o <body> do site original (dist antigo) com o da versão Astro, após mapear as URLs antigas.
// Uso: node scripts/compare-html.mjs <dist-antigo> <dist-novo>
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const [oldDir, newDir] = process.argv.slice(2);
const redirects = JSON.parse(readFileSync(new URL('../src/data/redirects.json', import.meta.url), 'utf8'));
const map = [
  ...Object.entries(redirects).map(([a, b]) => [a + '/', b]),
  ['/sobre-mim/', '/sobre-mim'], ['/atuacao/', '/psicoterapia'], ['/abordagem/', '/abordagem'], ['/psicologia-infantil/', '/psicologia-infantil'],
  ['"/fotos/"', '"/fotos"'], ['"/blog/"', '"/blog"'], ['"/contato/"', '"/contato"'],
];
const body = (h) => (h.match(/<body[^>]*>([\s\S]*)<\/body>/) || [, ''])[1]
  .replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\s+data-astro-cid-\w+/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').replace(/ \/>/g, '>').replace(/ >/g, '>').trim();
const pairs = [['index.html', 'index.html'], ['sobre-mim/index.html', 'sobre-mim.html'], ['atuacao/index.html', 'psicoterapia.html'], ['abordagem/index.html', 'abordagem.html'],
  ['psicologia-infantil/index.html', 'psicologia-infantil.html'], ['fotos/index.html', 'fotos.html'], ['entrevista/index.html', 'na-midia.html'], ['blog/index.html', 'blog.html'], ['contato/index.html', 'contato.html'], ['404.html', '404.html'],
  ...Object.entries(redirects).filter(([a]) => a.startsWith('/single-post')).map(([a, b]) => [a.slice(1) + '/index.html', b.slice(1) + '.html'])];
let bad = 0;
for (const [o, n] of pairs) {
  const fo = join(oldDir, o), fn = join(newDir, n);
  if (!existsSync(fo) || !existsSync(fn)) { console.log('FALTA', o, n); bad++; continue; }
  let a = body(readFileSync(fo, 'utf8'));
  for (const [x, y] of map) a = a.split(x).join(y);
  let b = body(readFileSync(fn, 'utf8'));
  if (n.startsWith('blog/')) b = b.replace('href="/blog" aria-current="page"', 'href="/blog"'); // melhoria intencional: Blog fica ativo no menu dentro de um artigo
  if (a === b) { console.log('= igual   ', n); continue; }
  bad++;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  console.log('! difere  ', n, '@', i, '\n   velho:', a.slice(Math.max(0, i - 60), i + 120), '\n   novo :', b.slice(Math.max(0, i - 60), i + 120));
}
console.log(bad ? `${bad} páginas com diferença` : 'todas iguais');
