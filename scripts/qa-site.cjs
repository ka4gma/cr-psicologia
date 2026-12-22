// QA de um site publicado (local ou Wix): status das rotas, redirects 301, links internos, imagens,
// erros de JS, rolagem horizontal (390/1440), tags de SEO duplicadas e JSON-LD válido.
// Uso: node scripts/qa-site.cjs <baseUrl> [saida.json]
const { chromium } = require('C:/Projetos/fisio-jessica-redesign/node_modules/playwright');
const fs = require('fs');
const base = (process.argv[2] || 'http://localhost:4321').replace(/\/$/, '');
const redirects = JSON.parse(fs.readFileSync(__dirname + '/../src/data/redirects.json', 'utf8'));
const routes = ['/', '/sobre-mim', '/psicoterapia', '/abordagem', '/psicologia-infantil', '/fotos', '/na-midia', '/blog', '/contato',
  ...Object.values(redirects).filter((d) => d.startsWith('/blog/'))];
const report = { base, routes: {}, redirects: {}, notFound: null, links: { checked: 0, broken: [] }, issues: [] };
(async () => {
  for (const r of routes) { const res = await fetch(base + r, { redirect: 'manual' }); report.routes[r] = res.status; }
  for (const [from, to] of Object.entries(redirects)) {
    const res = await fetch(base + from, { redirect: 'manual' });
    report.redirects[from] = { status: res.status, location: res.headers.get('location'), esperado: to };
  }
  const nf = await fetch(base + '/nao-existe-xyz', { redirect: 'manual' });
  report.notFound = { status: nf.status, title: ((await nf.text()).match(/<title>([^<]*)/) || [])[1] };
  let br; for (const ch of ['msedge', 'chrome']) { try { br = await chromium.launch({ channel: ch }); break; } catch (e) {} }
  const seen = new Set();
  // Um contexto novo por página (visita isolada), 3 em paralelo.
  // O Wix responde 429 após muitas requisições seguidas: nesse caso, repita só a parte afetada,
  // depois de uma pausa, com LARGURAS=390 e ROTAS=/blog/ (sem barra inicial convertida pelo Git Bash).
  const jobs = (process.env.LARGURAS || '1440,390').split(',').map(Number).flatMap((w) => routes.filter((r) => r.startsWith(process.env.ROTAS || '/')).map((r) => [w, r]));
  await Promise.all([0, 1, 2].map(async () => {
    while (jobs.length) {
      const [w, r] = jobs.shift();
      const ctx = await br.newContext({ viewport: { width: w, height: w > 800 ? 900 : 844 } });
      const p = await ctx.newPage();
      const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160))); p.on('console', (m) => m.type() === 'error' && errs.push('console: ' + m.text().slice(0, 160)));
      p.on('response', (x) => { if (x.status() >= 400 && x.url().startsWith(base)) errs.push(`HTTP ${x.status()} ${x.url().replace(base, '')}`); });
      await p.goto(base + r, { waitUntil: 'load', timeout: 20000 }).catch(() => report.issues.push(`${w}${r}: load > 20 s`));
      // A telemetria do Wix pode manter a rede ativa: espera ociosa com teto, sem derrubar o teste.
      await p.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
      const info = await p.evaluate(() => ({
        titles: document.querySelectorAll('title').length, descs: document.querySelectorAll('meta[name=description]').length,
        canon: [...document.querySelectorAll('link[rel=canonical]')].map((e) => e.href), robots: [...document.querySelectorAll('meta[name=robots]')].map((e) => e.content),
        og: document.querySelectorAll('meta[property="og:title"]').length, tw: document.querySelectorAll('meta[name="twitter:card"]').length,
        h1: document.querySelectorAll('h1').length, wixTags: document.querySelectorAll('[wix-seo-tag]').length,
        ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((e) => { try { return JSON.parse(e.textContent)['@type']; } catch { return 'INVÁLIDO'; } }),
        broken: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src).map((i) => i.getAttribute('src')),
        overflow: document.documentElement.scrollWidth > innerWidth, links: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')),
      }));
      const tag = `${w}${r}`;
      if (info.titles !== 1) report.issues.push(`${tag}: ${info.titles} <title>`);
      if (info.descs !== 1) report.issues.push(`${tag}: ${info.descs} meta description`);
      if (info.canon.length !== 1) report.issues.push(`${tag}: ${info.canon.length} canonical ${JSON.stringify(info.canon)}`);
      if (info.h1 !== 1) report.issues.push(`${tag}: ${info.h1} h1`);
      if (info.broken.length) report.issues.push(`${tag}: imagens quebradas ${info.broken}`);
      if (info.overflow) report.issues.push(`${tag}: rolagem horizontal`);
      if (info.ld.includes('INVÁLIDO')) report.issues.push(`${tag}: JSON-LD inválido`);
      if (errs.length) report.issues.push(`${tag}: erros ${JSON.stringify(errs)}`);
      if (w === 1440) { report.routes[r] = { status: report.routes[r], canon: info.canon[0], ld: info.ld, og: info.og, tw: info.tw, wixTags: info.wixTags, robots: info.robots }; info.links.forEach((l) => seen.add(l.split('#')[0])); }
      await ctx.close();
    }
  }));
  await Promise.all([...seen].map(async (l) => { const res = await fetch(base + l, { redirect: 'manual' }); report.links.checked++; if (res.status >= 300) report.links.broken.push(`${l} -> ${res.status}`); }));
  await br.close();
  fs.writeFileSync(process.argv[3] || 'qa-site.json', JSON.stringify(report, null, 1));
  console.log(JSON.stringify({ issues: report.issues, linksVerificados: report.links.checked, linksComProblema: report.links.broken, naoEncontrada: report.notFound, redirects: Object.fromEntries(Object.entries(report.redirects).map(([k, v]) => [k, `${v.status} ${v.location}`])) }, null, 1));
})();
