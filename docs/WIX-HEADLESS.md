# Site Astro no Wix Headless: arquitetura, URLs e resultado dos testes

Data dos testes: 2026-12-15. Projeto de teste descartável (nome "CR Teste Descartavel"), sem domínio personalizado.
URL de teste: https://headless-uyyxqbjijto-kau123ribe-140a.wix-site-host.com (conta de teste, não é o projeto da Carolina).

## Arquitetura

Astro 5 (o Wix aceita só Astro 5 ou 7), `output: 'server'`, adaptador `@wix/astro-wix-hosting-adapter`, integrações `@wix/astro` e `@wix/astro-pages`
(adicionadas por `npm create @wix/new@latest -- headless link`).
O HTML das seções foi reaproveitado dos geradores originais (`src/lib/`), para não reescrever o que já funcionava; o cabeçalho, o rodapé,
o lightbox, o `<head>`/SEO e o layout são componentes Astro.

```
astro.config.mjs            rotas sem barra final, redirects 301 lidos de src/data/redirects.json
wix.config.json             ligação com o projeto Wix (appId/siteId)
public/                     img/ e fonts/
src/
  layouts/Base.astro        documento, fontes, CSS, JS, header/footer
  components/               Header, Footer, Lightbox, Seo (.astro)
  pages/                    index, sobre-mim, psicoterapia, abordagem, psicologia-infantil, fotos, na-midia, contato, 404
  pages/blog/               index.astro e [slug].astro
  lib/                      ui.js (dados e helpers), sections.js, layout.js, pages/*.js (conteúdo de cada página)
  data/                     site.json, content.json, posts.json, redirects.json
  styles/                   fonts.css, site.css, pages.css
  scripts/site.js           menu, tranças em SVG, lightbox, formulário -> WhatsApp
scripts/                    compare-html.mjs (paridade de HTML), qa-site.cjs (QA de um site publicado)
```

## Mapa de URLs

| Página | URL nova | URL antiga (Wix) | Ação |
|---|---|---|---|
| Home | `/` | `/` | Manter |
| Sobre mim | `/sobre-mim` | `/sobre-mim` | Manter |
| Psicoterapia (áreas de atuação) | `/psicoterapia` | não existia | Nova |
| Abordagem (TCC) | `/abordagem` | não existia | Nova |
| Psicologia infantil | `/psicologia-infantil` | `/psicologia-infantil` | Manter |
| Fotos do consultório | `/fotos` | `/fotos` | Manter |
| Na mídia | `/na-midia` | `/entrevista` | Renomear + 301 |
| Blog | `/blog` | `/blog` | Manter |
| Contato | `/contato` | `/contato` | Manter |
| 10 artigos | `/blog/<slug>` | `/single-post/...` | Renomear + 301 |

## Redirecionamentos 301 (src/data/redirects.json)

| URL antiga | URL nova |
|---|---|
| `/single-post/feliz-ano-novo` | `/blog/feliz-ano-novo` |
| `/single-post/10-formas-para-diminuir-a-ansiedade` | `/blog/10-formas-para-diminuir-a-ansiedade` |
| `/single-post/punir-e-educar` | `/blog/punir-e-educar` |
| `/single-post/2017/10/09/birra` | `/blog/birra` |
| `/single-post/terapia-aba-em-fortaleza` | `/blog/terapia-aba-em-fortaleza` |
| `/single-post/_tdah` | `/blog/tdah` |
| `/single-post/ansiedade-infantil` | `/blog/ansiedade-infantil` |
| `/single-post/2017/06/27/adolescentes` | `/blog/adolescentes` |
| `/single-post/2017/04/08/autismo` | `/blog/autismo` |
| `/single-post/2017/04/01/autismo-abril-azul` | `/blog/autismo-abril-azul` |
| `/entrevista` | `/na-midia` |

Nenhuma URL antiga vai para a home. URLs com barra final (`/x/`) o Wix redireciona sozinho para `/x`.

## Resultados no Wix (teste)

| Requisito | Resultado |
|---|---|
| Astro roda no Wix Headless | APROVADO |
| Rotas limpas (`/sobre-mim` etc.) | APROVADO, mas só com renderização no servidor (ver limitações) |
| Navegação entre páginas, menu mobile, lightbox, formulário e WhatsApp | APROVADO |
| Página 404 personalizada (status 404) | APROVADO |
| Redirecionamentos 301 (11 de 11) | APROVADO |
| Imagens, fontes, CSS, JS; 0 links quebrados; sem rolagem horizontal | APROVADO |
| HTTPS (certificado do Wix e HSTS) | APROVADO |
| Layout idêntico ao original (390 e 1440 px) | APROVADO (diferenças só pelo selo "Built on Wix Headless" injetado) |
| SEO sem duplicidade, com o `<head>` próprio (modo `own`) | REPROVADO: 2 `<title>` e 2 canonical por página |
| SEO com valores do Wix (modo `wix`) | REPROVADO no estado atual: 1 tag de cada, mas valores genéricos e sem meta description (SEO 92) |
| SEO com títulos e descrições preenchidos no painel do Wix | NÃO TESTADO |
| Sitemap | REPROVADO: `/sitemap.xml` é do Wix, lista `/404` e não lista os 10 artigos |
| robots.txt | APROVADO (gerado pelo Wix, permite tudo); o conteúdo vem do painel |
| Lighthouse, home e artigo: Desempenho 97–100, Acessibilidade 95–96, Boas práticas 96, SEO 92 | REPROVADO frente ao mínimo 100 (ver causas) |
| Selo "Built on Wix Headless", erro de console do Wix | DEPENDE DA MIGRAÇÃO OFICIAL (plano pago da Carolina) |
| Redirecionamentos pelo painel do Wix, conexão do domínio, Wix Blog/Forms do site antigo | DEPENDE DA MIGRAÇÃO OFICIAL |

## Limitações encontradas

1. **Páginas pré-renderizadas (`prerender = true`) não funcionam com URL limpa**: o Wix serve arquivos estáticos só pelo caminho exato
   (`/sobre-mim.html`), e `/sobre-mim` dá 404. Todas as páginas precisam ser renderizadas no servidor (sem `prerender`).
2. **Conflito de SEO**: o Wix injeta no `<head>` (middleware, `wix-seo-tag="true"`) title, canonical, Open Graph e Twitter a partir do painel.
   Com tags próprias no layout ficam duas de cada. A documentação do Wix manda deixar o painel como dono dessas tags.
   Valores padrão do Wix: título "Sobre-mim | <nome do site>", sem descrição.
3. **Artigos**: `/blog/[slug]` é uma rota só no registro de páginas do Wix. Em modo `wix`, os 10 artigos compartilham o mesmo título padrão.
   Para um título/descrição por artigo seria preciso uma rota estática por artigo (ou a API de SEO do Wix, não testada).
4. **Sitemap e robots são reservados do Wix** (`/sitemap.xml`, `*-sitemap.xml`, `/robots.txt`). Os artigos não entram; seria preciso um sitemap
   próprio em outro caminho (ex.: `/sitemap-pages.xml`, sem terminar em `-sitemap.xml`) enviado à parte ao Search Console.
5. **JSON-LD na home**: o Wix gera `LocalBusiness`/`WebSite` próprio (`static-page-home-page-schema`) além do nosso.
6. **Acessibilidade 95**: o selo "Built on Wix Headless" (plano gratuito) cobre o botão flutuante do WhatsApp (`target-size`).
7. **Boas práticas 96**: erro de console do script do Wix (`AppId ... error code: Client 404`).
8. **Astro 6 não é suportado** (só 5 ou 7); `Astro.request.headers` gera avisos de build em páginas pré-renderizadas.

## Verificação local (sem Wix)

- `node scripts/compare-html.mjs <dist-antigo> <dist-novo>`: `<body>` das 20 páginas idêntico (exceto o item "Blog" ativo no menu dentro de artigos).
- Comparação por pixels, 20 páginas x 2 larguras: idênticas, exceto a animação das tranças da home a 1440 px (depende da rolagem) e o item de menu ativo nos artigos.
- `node scripts/qa-site.cjs <url>`: status das rotas, redirects, links internos, imagens, erros de JS, rolagem horizontal, tags de SEO duplicadas e JSON-LD.

## Modos de SEO

`PUBLIC_SEO_MODE=own` (padrão): o layout emite title, description, canonical, Open Graph e Twitter. `PUBLIC_SEO_MODE=wix`: o layout não emite essas tags
(o painel do Wix é o dono). Nenhum dos dois passou nos testes no estado atual.

## Estimativa para produção (se a migração for aprovada)

| Item | Esforço |
|---|---|
| Modo `wix` + preencher título e descrição de 9 páginas principais no painel (ou via API do Wix, a investigar) | 2 a 3 h |
| Uma rota estática por artigo, para SEO individual, mais o painel | 2 a 3 h |
| Sitemap próprio com os artigos e envio ao Search Console | 1 a 2 h |
| Migração pelo painel da Carolina (só a dona inicia), checklist pós-migração, apps/formulários do Wix antigo | 3 a 4 h |
| QA final (rotas, SEO entregue, PageSpeed mobile e desktop, selo do Wix) | 2 h |
| Total | cerca de 2 dias de trabalho, mais a participação da Carolina como dona do site |
