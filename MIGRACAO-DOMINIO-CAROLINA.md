# Migração do site para carolinaramospsi.com

Este documento tem duas partes: a **Parte A** é para a Carolina (só o DNS no Wix) e a **Parte B** é para quem cuida do repositório (virada, validação e HTTPS).

## Estado em 2026-12-14

| Item | Estado |
|---|---|
| Projeto preparado para a raiz do domínio | **Concluído** (build sem prefixo, gera `dist/CNAME`) |
| Arquivo `CNAME` no artefato | **Concluído** (`carolinaramospsi.com`, só em build de produção) |
| Workflow de publicação | **Concluído** (`.github/workflows/deploy-dominio.yml`, só manual) |
| Pages com domínio personalizado | **Não configurado de propósito** (ver "Por que ainda não") |
| DNS no Wix | **Aguardando Carolina** |
| HTTPS no domínio próprio | **Pendente de validação** (só depois do DNS) |

Hoje nada mudou no ar: o Wix continua servindo o domínio e a prévia continua em https://ka4gma.github.io/cr-psicologia/.

### Por que ainda não

Ao salvar o domínio personalizado no GitHub Pages, o endereço `ka4gma.github.io/cr-psicologia/` passa a redirecionar para `carolinaramospsi.com`. Enquanto o DNS ainda aponta para o Wix, esse redirecionamento levaria a prévia para o site antigo. Por isso a virada (Parte B, passo 1) deve ser feita no mesmo dia em que a Carolina alterar o DNS.

### DNS atual (conferido em resolvedor público, 2026-12-14)

| Tipo | Host | Valor |
|---|---|---|
| A | @ | 185.230.63.171, 185.230.63.186, 185.230.63.107 (Wix) |
| CNAME | www | cdn3.wixdns.net (Wix) |
| CNAME | m | www71.wixdns.net (Wix, versão mobile) |
| NS | | ns14.wixdns.net, ns15.wixdns.net |
| MX / TXT | | nenhum visível publicamente |

A ausência de MX/TXT em consulta pública não prova que não há e-mail ligado ao domínio. O e-mail de contato do site é `carolinaramospsi@gmail.com` (Gmail comum), mas a Carolina deve confirmar se usa algum endereço `@carolinaramospsi.com`. Se usar, **não mexa em registros MX/TXT**.

---

## Parte A. Passo a passo para a Carolina (Wix)

Faça somente quando o time técnico avisar que a Parte B, passo 1, está pronta.

1. Entre na conta Wix e vá em **Domínios**.
2. Ao lado de `carolinaramospsi.com`, clique nos três pontinhos e escolha **Gerenciar registros DNS** (fonte: [Wix, conectar domínio a site externo](https://support.wix.com/en/article/connecting-a-wix-domain-to-an-external-site)).
3. Tire uma captura de tela da página inteira de registros **antes de alterar qualquer coisa** e guarde. Ela serve para desfazer.
4. Na seção **A (Host)**, para o host `@`:
   - Apague os três registros atuais (185.230.63.171, 185.230.63.186, 185.230.63.107).
   - Crie quatro registros A, todos com host `@`:

   | Tipo | Host | Valor |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |

5. Na seção **CNAME (Aliases)**, edite o registro `www` que já existe (não crie um segundo):

   | Tipo | Host | Valor |
   |---|---|---|
   | CNAME | www | ka4gma.github.io |

   O valor é só `ka4gma.github.io`, sem `/cr-psicologia`.
6. **Deixe como está:** o CNAME `m`, os nameservers (ns14/ns15.wixdns.net) e qualquer registro MX ou TXT.
7. Salve e avise o time técnico.

Observações:

- **Propagação:** pode levar de minutos até 24 horas (a Wix recomenda esperar até 48 horas). Durante esse período, alguns visitantes veem o site antigo e outros o novo.
- **Certificado HTTPS:** o GitHub só emite o certificado depois que o DNS aponta para ele. Nesse intervalo o navegador pode mostrar aviso de segurança em `https://carolinaramospsi.com`. É esperado e some quando o certificado é emitido.
- **Não cancele o domínio nem o plano de domínio na Wix.** O DNS continua sendo gerenciado lá.
- O site antigo continua dentro da conta Wix, mas deixa de ser exibido neste endereço depois da troca.
- **Se a Wix não deixar editar/apagar os registros A**, ou pedir para "desconectar" o domínio do site Wix, pare e avise. Isso não foi verificado (não temos acesso à conta) e muda o procedimento.

### Como desfazer

Restaurar o DNS antigo: apagar os quatro registros A do GitHub, recriar os três A do Wix (185.230.63.171, 185.230.63.186, 185.230.63.107) e voltar o CNAME `www` para `cdn3.wixdns.net`. Também funciona o botão de restaurar padrões da Wix, se aparecer.

---

## Parte B. Virada, validação e HTTPS (time técnico)

### 1. Virada no GitHub (no mesmo dia do DNS)

Este passo muda o comportamento do endereço `github.io` (redireciona para o domínio) e a fonte do Pages (Actions no lugar do branch `gh-pages`). Só execute com o aviso da Carolina.

```powershell
gh api -X PUT repos/ka4gma/cr-psicologia/pages -f build_type=workflow -f cname=carolinaramospsi.com
gh workflow run deploy-dominio.yml --repo ka4gma/cr-psicologia
gh run watch --repo ka4gma/cr-psicologia
```

O workflow roda build, `npm test` e confere o artefato (CNAME correto, sem `noindex`, sem referência a `/cr-psicologia`) antes de publicar. O branch `gh-pages` não é apagado: é o ponto de retorno.

Retorno ao estado de prévia:

```powershell
gh api -X PUT repos/ka4gma/cr-psicologia/pages -f build_type=legacy -f "source[branch]=gh-pages" -f "source[path]=/"
```

(depois remover o domínio personalizado nas configurações do Pages se for o caso.)

### 2. Validar o DNS (depois que a Carolina salvar)

```powershell
nslookup carolinaramospsi.com 8.8.8.8
nslookup www.carolinaramospsi.com 8.8.8.8
```

Esperado: quatro IPs `185.199.108–111.153` no domínio raiz e `ka4gma.github.io` no `www`. Conferir também o aviso de DNS na página Settings > Pages.

### 3. HTTPS

Quando o certificado estiver emitido (pode levar até 24 horas), habilitar:

```powershell
gh api -X PUT repos/ka4gma/cr-psicologia/pages -F https_enforced=true
```

Depois testar `https://carolinaramospsi.com` e `https://www.carolinaramospsi.com` (o `www` deve redirecionar para o domínio raiz), imagens, fontes, navegação, botões de WhatsApp, e ausência de erro de certificado ou conteúdo misto.

### 4. Busca

- Enviar `https://carolinaramospsi.com/sitemap.xml` no Google Search Console.
- As URLs antigas do Wix (`/sobre-mim`, `/single-post/...`, `/blog`) foram mantidas. Os sitemaps antigos do Wix (`/pages-sitemap.xml`, `/blog-posts-sitemap.xml`) deixam de existir; é esperado.

### Decisão pendente: domínio principal com ou sem `www`

Hoje o Wix tem `https://www.carolinaramospsi.com` como endereço principal (o domínio raiz redireciona para o `www` e o canonical declarado é o `www`; conferido em 2026-12-14). A instrução desta migração definiu o domínio raiz como principal, e foi o que ficou configurado (canonical, sitemap e `CNAME`). O DNS da Parte A funciona igual nos dois casos. Manter o `www` como principal preservaria o endereço já indexado pelo Google; para isso, trocar `siteUrl` em `src/data/site.json` para `https://www.carolinaramospsi.com`, ajustar a conferência do `CNAME` no workflow e usar `cname=www.carolinaramospsi.com` no passo 1. O Google lida com a mudança por redirecionamento 301 e canonical, com oscilação temporária possível. Não verificado: qual versão tem mais páginas indexadas.

### Como a configuração foi feita

- `build.mjs`: em build de produção (sem `BASE` e sem `NOINDEX`) grava `dist/CNAME` com o host de `site.siteUrl`. Builds de prévia (`BASE`/`NOINDEX`) nunca geram `CNAME`, para não ativar o domínio sem querer.
- `src/data/site.json`: `siteUrl` agora é `https://carolinaramospsi.com` (canonical, sitemap, dados estruturados).
- `.github/workflows/deploy-dominio.yml`: publicação manual pelo GitHub Actions, sem push forçado.
- O projeto é um gerador estático em Node (`build.mjs`), sem Vite/React. Não há `vite.config` nem `base`; a raiz é o comportamento padrão do build.

### Verificações feitas (2026-12-14)

- `npm run build`: 19 páginas + 404, `dist/CNAME` = `carolinaramospsi.com`, `robots.txt` com `Allow: /` e sitemap no domínio novo.
- `npm test`: 20 páginas verificadas, sem problemas.
- Nenhuma ocorrência de `cr-psicologia`, `github.io` ou `www.carolinaramospsi` em `dist/`.
- QA visual em 1440 e 390 px sem problemas; nas 7 páginas conferidas: zero imagem quebrada, zero resposta HTTP >= 400, zero erro de JavaScript, sem rolagem horizontal, fontes carregadas.
- Não executado: o workflow no GitHub e o certificado, que dependem da virada e do DNS.
