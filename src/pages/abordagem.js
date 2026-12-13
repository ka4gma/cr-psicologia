import { posts, btnWa, esc, site } from '../components/ui.js';
import { page } from '../components/layout.js';
import { pageHero, ctaBand, postRows } from '../components/sections.js';

export function abordagem() {
  const leitura = ['10-formas-para-diminuir-a-ansiedade', 'ansiedade-infantil'].map((k) => posts.find((p) => p.key === k)).filter(Boolean);
  const body = `
${pageHero({ title: 'Abordagem terapêutica', lead: 'Psicoterapia com base na Terapia Cognitivo-Comportamental (TCC).', crumbs: [{ label: 'Abordagem' }] })}

<section class="infantil sec papelao claro" aria-labelledby="h-tcc">
  <div class="wrap duas">
    <div><h2 id="h-tcc">Terapia Cognitivo-Comportamental</h2></div>
    <div class="texto">
      <p class="lead">A Terapia Cognitivo-Comportamental, em forma de psicoterapia, ajuda a pessoa a entender de forma clara a origem de seus comportamentos.</p>
      <p>A Carolina é especialista em TCC pelo CTC VEDA e atende todas as idades. A abordagem parte de uma ideia simples: o que pensamos, o que sentimos e o que fazemos estão ligados.</p>
      <h3>Psicoeducação</h3>
      <p>Por meio da psicoeducação, é possível identificar os pensamentos disfuncionais que causam sentimentos ruins e comportamentos inadequados, para então detê-los.</p>
      <h3>Técnicas de relaxamento</h3>
      <p>No tratamento da ansiedade, uma das técnicas da TCC é o relaxamento: algumas com foco na respiração e na tensão muscular, outras com foco em distração cognitiva.</p>
      <p class="fonte-nota">Fonte: artigo "Ansiedade", publicado no blog em 12 de julho de 2017.</p>
    </div>
  </div>
</section>

<section class="infantil sec salvia" aria-labelledby="h-form">
  <div class="wrap duas">
    <div><h2 id="h-form">Formações que compõem o trabalho</h2></div>
    <div class="texto">
      <p>Além da TCC, a trajetória da Carolina inclui formações que ampliam o olhar clínico:</p>
      <ul class="lista-simples">
        <li>Terapia do Esquema, Avaliação Psicológica, Transtornos alimentares e Psicoterapia de Grupo.</li>
        <li>Neuropsicologia (UNIFOR), com atuação em avaliação neuropsicológica.</li>
        <li>Análise do Comportamento Aplicada (ABA) e Autismo.</li>
        <li>Pós-graduação em Psicomotricidade Relacional (CIAR).</li>
      </ul>
      <p><a class="link" href="/sobre-mim/">Ver formação e experiência completas</a></p>
    </div>
  </div>
</section>

<section class="infantil sec papelao claro" aria-labelledby="h-fmt">
  <div class="wrap duas">
    <div><h2 id="h-fmt">Presencial ou online</h2></div>
    <div class="texto">
      <p>O atendimento acontece no consultório em Fortaleza (${esc(site.address.street)}, ${esc(site.address.room)}, ${esc(site.address.building)}) e também online.</p>
      <p>Para saber como funciona o acompanhamento e como agendar, fale diretamente com a Carolina.</p>
      <div class="acts">${btnWa('verde', 'Conversar pelo WhatsApp')}</div>
    </div>
  </div>
</section>

<section class="blog sec salvia" aria-labelledby="h-rel">
  <div class="wrap">
    <div class="topo"><h2 id="h-rel">Para ler</h2><a class="link" href="/blog/">Ver todos os artigos</a></div>
    ${postRows(leitura)}
  </div>
</section>

${ctaBand()}
`;
  return page({
    title: 'Abordagem terapêutica: Terapia Cognitivo-Comportamental',
    desc: 'A psicoterapia da psicóloga Carolina Ramos tem base na Terapia Cognitivo-Comportamental (TCC): psicoeducação, relaxamento e compreensão de pensamentos, emoções e comportamentos.',
    path: '/abordagem/',
    body,
  });
}
