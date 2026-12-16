// Gera docs/SEO-PAINEL-WIX.md: titulo/descricao de cada pagina para digitar no painel do Wix.
import { writeFileSync } from 'node:fs';
import { home } from '../src/lib/pages/home.js';
import { sobre } from '../src/lib/pages/sobre.js';
import { atuacao } from '../src/lib/pages/atuacao.js';
import { abordagem } from '../src/lib/pages/abordagem.js';
import { infantil } from '../src/lib/pages/infantil.js';
import { fotos } from '../src/lib/pages/fotos.js';
import { entrevistas } from '../src/lib/pages/entrevistas.js';
import { blogIndex } from '../src/lib/pages/blog.js';
import { contato, notFound } from '../src/lib/pages/contato.js';
import { post } from '../src/lib/pages/post.js';
import { posts } from '../src/lib/ui.js';

const rows = [home(), sobre(), atuacao(), abordagem(), infantil(), fotos(), entrevistas(), blogIndex(), contato(),
  ...posts.map((p, i) => post(p, i)), notFound()];
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|');
let md = `# SEO no painel do Wix (gerado por scripts/seo-checklist.mjs)\n\nPainel: SEO e GEO > Configurações de SEO > Páginas principais > Editar por página > Editar.\nA home mantém o título completo; nas demais o Wix aplica o padrão do painel, então o título abaixo já é o final.\n\n| # | URL | Título | Descrição | Indexável |\n|---|---|---|---|---|\n`;
rows.forEach((r, i) => {
  const url = r.path === '/404.html' ? '/404' : r.path;
  const idx = r.noindex ? 'NÃO (desligar)' : 'sim';
  const t = url === '/' ? r.title : `${r.title} | CR Psicologia e Saúde`;
  md += `| ${i + 1} | \`${url}\` | ${esc(t)} (${t.length}) | ${esc(r.desc)} (${(r.desc || '').length}) | ${idx} |\n`;
});
writeFileSync(new URL('../docs/SEO-PAINEL-WIX.md', import.meta.url), md);
writeFileSync(new URL('../docs/seo-painel.json', import.meta.url), JSON.stringify(rows.map((r) => { const url = r.path === '/404.html' ? '/404' : r.path; return { url, title: url === '/' ? r.title : `${r.title} | CR Psicologia e Saúde`, desc: r.desc || '', index: !r.noindex }; }), null, 1));
console.log(rows.length, 'linhas');
