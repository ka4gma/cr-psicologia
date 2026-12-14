// Gerador estático: src/ -> dist/. Sem dependências além das fontes (fontsource).
import { mkdirSync, rmSync, writeFileSync, readFileSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { posts, site } from './src/components/ui.js';
import { fontCss } from './src/components/layout.js';
import { home } from './src/pages/home.js';
import { sobre } from './src/pages/sobre.js';
import { atuacao } from './src/pages/atuacao.js';
import { infantil } from './src/pages/infantil.js';
import { abordagem } from './src/pages/abordagem.js';
import { fotos } from './src/pages/fotos.js';
import { entrevistas } from './src/pages/entrevistas.js';
import { blogIndex } from './src/pages/blog.js';
import { post } from './src/pages/post.js';
import { contato, notFound } from './src/pages/contato.js';

const root = dirname(fileURLToPath(import.meta.url));
// BASE: prefixo para hospedagem em subpasta (ex.: GitHub Pages /cr-psicologia). NOINDEX=1 bloqueia indexação (cópia de homologação).
const BASE = (process.env.BASE || '').replace(/\/$/, '');
const NOINDEX = process.env.NOINDEX === '1';
const withBase = (html) => {
  let out = BASE ? html.replace(/(href|src)="\/(?!\/)/g, `$1="${BASE}/`) : html;
  if (NOINDEX && !out.includes('name="robots"')) out = out.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex">');
  return out;
};
const dist = join(root, 'dist');
for (const f of existsSync(dist) ? readdirSync(dist) : []) rmSync(join(dist, f), { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const write = (rel, data) => {
  const f = join(dist, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, data);
};

// --- páginas (URLs originais preservadas; /atuacao/ e /abordagem/ são novas) ---
const pages = [
  ['/', home()],
  ['/sobre-mim/', sobre()],
  ['/atuacao/', atuacao()],
  ['/abordagem/', abordagem()],
  ['/psicologia-infantil/', infantil()],
  ['/fotos/', fotos()],
  ['/entrevista/', entrevistas()],
  ['/blog/', blogIndex()],
  ['/contato/', contato()],
  ...posts.map((p, i) => [p.path + '/', post(p, i)]),
];
for (const [url, html] of pages) write(url === '/' ? 'index.html' : join(url, 'index.html'), withBase(html));
write('404.html', withBase(notFound()));

// --- estilos e scripts ---
const css = ['site.css', 'pages.css'].map((f) => readFileSync(join(root, 'src/styles', f), 'utf8')).join('\n');
write('assets/site.css', (BASE ? fontCss.replaceAll('url(/fonts/', `url(${BASE}/fonts/`) : fontCss) + '\n' + css);
write('assets/site.js', readFileSync(join(root, 'src/scripts/site.js'), 'utf8'));

// --- assets e fontes ---
cpSync(join(root, 'public'), dist, { recursive: true });
const fonts = [
  ['@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2', 'hanken-grotesk-latin-wght-normal.woff2'],
];
for (const [src, name] of fonts) {
  const from = join(root, 'node_modules', src);
  if (!existsSync(from)) throw new Error('Fonte ausente: ' + from);
  mkdirSync(join(dist, 'fonts'), { recursive: true });
  cpSync(from, join(dist, 'fonts', name));
}

// --- SEO ---
const urls = pages.map(([u]) => u);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.siteUrl}${u}</loc></url>`).join('\n')}\n</urlset>\n`
);
write('robots.txt', NOINDEX ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${site.siteUrl}/sitemap.xml\n`);

// CNAME so em build de producao (raiz, indexavel): build de homologacao (BASE/NOINDEX) nao pode ativar o dominio proprio.
if (!BASE && !NOINDEX) write('CNAME', new URL(site.siteUrl).hostname + '\n');

console.log(`dist: ${pages.length} páginas + 404`);
