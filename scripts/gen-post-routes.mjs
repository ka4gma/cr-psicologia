// Gera 1 rota estatica por artigo (src/pages/blog/<slug>.astro).
// Motivo: o Wix registra rota dinamica ([slug]) como UMA linha no painel SEO,
// sem SEO individual e sem entrada no pages-sitemap.xml.
import { writeFileSync, rmSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const posts = createRequire(import.meta.url)('../src/data/posts.json');
const slugOf = (p) => (p.path || '').split('/').pop().replace(/^_/, '');
const dir = new URL('../src/pages/blog/', import.meta.url);
for (const f of readdirSync(dir)) if (f !== 'index.astro') rmSync(new URL(f, dir));
posts.forEach((p) => {
  const slug = slugOf(p);
  writeFileSync(new URL(`${slug}.astro`, dir), `---
import Base from '../../layouts/Base.astro';
import { post } from '../../lib/pages/post.js';
import { posts } from '../../lib/ui.js';
const i = posts.findIndex((p) => p.slug === '${slug}');
---
<Base {...post(posts[i], i)} />
`);
  console.log(slug);
});
