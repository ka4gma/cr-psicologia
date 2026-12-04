import { site, posts, esc, btnWa, btn, waUrl } from '../components/ui.js';
import { page } from '../components/layout.js';
import { formacaoDestaque, areasDupla, temasLista, faixaMidia, postRows, ctaBand, muralCompacto, trama3, orgSchema } from '../components/sections.js';

export function home() {
  const body = `
<!-- HERO -->
<section class="hero pano" id="inicio" aria-labelledby="h-hero">
  <div class="wrap">
    <div>
      <!-- Título do mockup do briefing, aprovado pelo usuário -->
      <h1 id="h-hero">Um espaço de acolhimento para crescer, <span style="white-space:nowrap">compreender e</span> <span class="scr">florescer.</span></h1>
      <p class="sub">Psicoterapia com escuta e cuidado, para crianças, adolescentes e adultos. Presencial em Fortaleza e online.</p>
      <div class="acts">
        ${btnWa('fio', 'Falar pelo WhatsApp')}
        <a class="link crp" href="/sobre-mim/">Conheça meu trabalho</a>
      </div>
    </div>
    <figure class="print retrato cai" style="--r0:-6deg">
      <span class="pin" aria-hidden="true"></span>
      <img src="/img/carolina-retrato.jpg" alt="Retrato da psicóloga Carolina Ramos" width="313" height="399" fetchpriority="high">
      <figcaption><span class="scr">${esc(site.person)}</span><small>${esc(site.role)} · ${esc(site.crp)}</small></figcaption>
    </figure>
  </div>
  <div class="trama-hero" aria-hidden="true"><svg data-braid="hero" viewBox="0 0 1440 250" preserveAspectRatio="none"></svg></div>
</section>

${faixaMidia()}

<!-- TEMAS -->
<section class="temas sec papelao claro" id="temas" aria-labelledby="h-temas">
  <div class="wrap">
    <h2 id="h-temas">Por onde você quer começar?</h2>
    <p class="intro">Alguns assuntos sobre os quais a Carolina escreve. Escolha um para ler ou fale diretamente com ela.</p>
    ${temasLista()}
  </div>
</section>

<!-- SOBRE -->
<section class="sobre sec salvia" id="sobre" aria-labelledby="h-sobre">
  <div class="wrap grid">
    <div>
      <h2 id="h-sobre">Formação e experiência clínica</h2>
      <p class="lead">Psicóloga graduada pela Universidade de Fortaleza (UNIFOR), especialista em Neuropsicologia (UNIFOR) e em Terapia Cognitivo-Comportamental (CTC VEDA), com pós-graduação em Psicomotricidade Relacional e especialização em Autismo.</p>
      ${btnWa('verde', 'Conversar pelo WhatsApp')}
    </div>
    <div>
      ${formacaoDestaque(['Graduação em Psicologia', 'Especialista em Terapia Cognitivo-Comportamental', 'Especialista em Neuropsicologia', 'Especialista em Autismo'])}
      <p class="mais"><a class="link" href="/sobre-mim/">Ver formação e experiência completas</a></p>
    </div>
  </div>
</section>

<!-- ATUAÇÃO -->
<section class="atuacao sec papelao claro" id="atuacao" aria-labelledby="h-atuacao">
  <div class="wrap">
    <div class="topo">
      <h2 id="h-atuacao">Cuidado que respeita cada história</h2>
      <p>Atendimento a crianças, adolescentes e adultos, presencial e online.</p>
    </div>
    ${areasDupla(['infancia-adolescencia', 'adultos', 'avaliacao-neuropsicologica', 'autismo-aba'])}
    <p class="mais-atuacao"><a class="link" href="/atuacao/">Ver todas as áreas de atuação</a></p>
  </div>
</section>

${trama3}

<!-- ESPAÇO -->
<section class="espaco sec salvia" id="espaco" aria-labelledby="h-espaco">
  <div class="wrap">
    <h2 id="h-espaco">Um consultório pensado para o acolhimento</h2>
    ${muralCompacto()}
    <p class="mais"><a class="link" href="/fotos/">Ver todas as fotos</a></p>
  </div>
</section>

<!-- BLOG -->
<section class="blog sec papelao claro" id="blog" aria-labelledby="h-blog">
  <div class="wrap">
    <div class="topo">
      <h2 id="h-blog">Conteúdos recentes</h2>
      <a class="link" style="color:var(--verde)" href="/blog/">Ver todos os artigos</a>
    </div>
    ${postRows(posts.slice(0, 3))}
  </div>
</section>

${ctaBand()}
`;
  return page({
    title: 'CR Psicologia e Saúde | Psicóloga Carolina Ramos em Fortaleza',
    desc: 'Psicóloga Carolina Ramos (CRP 11/09406), Fortaleza – CE. Neuropsicologia, Terapia Cognitivo-Comportamental, psicologia na infância e adolescência, autismo e terapia ABA, psicomotricidade relacional. Atendimento presencial e online.',
    path: '/',
    body,
    lb: true,
    schema: [orgSchema()],
  });
}
