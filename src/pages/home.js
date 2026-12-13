import { site, posts, esc, btnWa, carolinaPhoto } from '../components/ui.js';
import { page } from '../components/layout.js';
import { formacaoDestaque, postRows, ctaBand, muralCompacto, tramaAbordagem, secaoMidia, orgSchema } from '../components/sections.js';

const perguntas = [
  'Como tenho lidado com o que sinto?',
  'O que me esgota, e o que me recompõe?',
  'Que padrões se repetem nas minhas relações?',
  'De que eu preciso agora?',
];

const passos = [
  ['Primeiro contato', 'Você escreve pelo WhatsApp e tira suas dúvidas sobre o atendimento.'],
  ['Formato do atendimento', 'O acompanhamento pode ser presencial, no consultório em Fortaleza, ou online.'],
  ['Psicoterapia', 'O acompanhamento acontece em sessões de psicoterapia, com escuta profissional e base na TCC.'],
];

export function home() {
  const leituras = ['10-formas-para-diminuir-a-ansiedade', '_tdah', '2017_04_01_autismo-abril-azul'].map((k) => posts.find((p) => p.key === k)).filter(Boolean);
  const body = `
<!-- HERO -->
<section class="hero pano" id="inicio" aria-labelledby="h-hero">
  <div class="wrap">
    <div>
      <h1 id="h-hero">Um espaço para se escutar e <span class="scr">se compreender.</span></h1>
      <p class="sub">Psicoterapia com escuta profissional e acolhimento, para quem quer cuidar da saúde mental e conhecer melhor a si mesmo. Presencial em Fortaleza e online.</p>
      <div class="acts">
        ${btnWa('fio', 'Falar pelo WhatsApp')}
        <a class="link crp" href="/sobre-mim/">Conheça meu trabalho</a>
      </div>
    </div>
    <figure class="print retrato cai" style="--r0:-6deg">
      <span class="pin" aria-hidden="true"></span>
      ${carolinaPhoto({ lazy: false })}
      <figcaption><span class="scr">${esc(site.person)}</span><small>${esc(site.role)} · ${esc(site.crp)}</small></figcaption>
    </figure>
  </div>
  <div class="trama-hero" aria-hidden="true"><svg data-braid="hero" viewBox="0 0 1440 250" preserveAspectRatio="none"></svg></div>
</section>

<!-- IMPORTÂNCIA DA PSICOTERAPIA -->
<section class="importancia sec papelao claro" id="psicoterapia" aria-labelledby="h-imp">
  <div class="wrap duas-col">
    <div>
      <h2 id="h-imp">A importância da psicoterapia</h2>
      <p class="lead">A psicoterapia é um espaço de escuta profissional para olhar com cuidado para o que se sente, se pensa e se vive. Pessoas procuram terapia em momentos muito diferentes da vida.</p>
      <p class="mais"><a class="link" href="/atuacao/">Conhecer o atendimento</a></p>
    </div>
    <ol class="principios">
      <li><h3>Escuta profissional</h3><p>Um lugar para falar sobre o que pesa, com acolhimento e sigilo profissional.</p></li>
      <li><h3>Compreensão de si</h3><p>Entender como pensamentos, emoções e comportamentos se relacionam ajuda a reconhecer padrões e a escolher como responder a eles.</p></li>
      <li><h3>Cuidado contínuo</h3><p>Cuidar da saúde mental é um processo, no ritmo de cada pessoa, e faz parte da qualidade de vida e das relações.</p></li>
    </ol>
  </div>
</section>

<!-- AUTOCONHECIMENTO E AUTOCUIDADO -->
<section class="autoconhecimento sec salvia" id="autoconhecimento" aria-labelledby="h-auto">
  <div class="wrap duas-col">
    <div>
      <h2 id="h-auto">Autoconhecimento e autocuidado</h2>
      <p class="lead">Autoconhecimento é perceber o que se sente e por quê. Autocuidado é agir a partir dessa percepção: respeitar limites, pedir ajuda, cuidar do corpo e das relações.</p>
      <div class="acts">${btnWa('verde', 'Conversar pelo WhatsApp')}</div>
    </div>
    <div>
      <p class="rotulo">Perguntas que a terapia ajuda a explorar</p>
      <ul class="perguntas">
        ${perguntas.map((q) => `<li>${esc(q)}</li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>

<!-- AVALIAÇÃO NEUROPSICOLÓGICA -->
<section class="neuro sec pano" id="avaliacao-neuropsicologica" aria-labelledby="h-neuro">
  <div class="wrap duas-col">
    <div>
      <h2 id="h-neuro">Avaliação neuropsicológica</h2>
      <p class="lead">Um diagnóstico correto é o ponto de partida para o cuidado adequado. A avaliação neuropsicológica investiga funções como atenção, memória, linguagem e funções executivas, além de aspectos emocionais e comportamentais, com instrumentos padronizados e fundamentação científica.</p>
      <p class="assina">Realizada pela Carolina, especialista em Neuropsicologia pela Universidade de Fortaleza (UNIFOR).</p>
      <div class="acts">${btnWa('fio', 'Conversar sobre a avaliação', 'Olá Carolina! Gostaria de mais informações sobre avaliação neuropsicológica.')} <a class="link" href="/atuacao/#avaliacao-neuropsicologica">Saber mais</a></div>
    </div>
    <ol class="principios">
      <li><h3>Por que avaliar</h3><p>Muitos quadros têm sinais parecidos. A avaliação reúne entrevistas, testes e observação clínica para compreender cada caso com precisão e contribuir para um diagnóstico bem fundamentado.</p></li>
      <li><h3>Transtornos do neurodesenvolvimento</h3><p>Investigação de TDAH, Transtorno do Espectro Autista (TEA) e outros transtornos do neurodesenvolvimento.</p></li>
      <li><h3>Transtornos psiquiátricos</h3><p>Apoio ao diagnóstico de quadros como transtorno de ansiedade generalizada (TAG), transtorno de personalidade borderline (TPB) e transtorno afetivo bipolar (TAB), entre outros.</p></li>
    </ol>
  </div>
</section>

<!-- APRESENTAÇÃO -->
<section class="sobre sec papelao claro" id="sobre" aria-labelledby="h-sobre">
  <div class="wrap grid">
    <div>
      <h2 id="h-sobre">Carolina Ramos, psicóloga clínica</h2>
      <p class="lead">Graduada pela Universidade de Fortaleza (UNIFOR), é especialista em Neuropsicologia (UNIFOR) e em Terapia Cognitivo-Comportamental (CTC VEDA). Atende em psicoterapia individual e em grupo, presencialmente em Fortaleza e online.</p>
      ${btnWa('verde', 'Conversar pelo WhatsApp')}
    </div>
    <div>
      ${formacaoDestaque(['Graduação em Psicologia', 'Especialista em Terapia Cognitivo-Comportamental', 'Especialista em Neuropsicologia'])}
      <p class="mais"><a class="link" href="/sobre-mim/">Ver formação e experiência completas</a></p>
    </div>
  </div>
</section>

${tramaAbordagem}

<!-- COMO FUNCIONA -->
<section class="passos-sec sec papelao claro" id="como-funciona" aria-labelledby="h-como">
  <div class="wrap">
    <h2 id="h-como">Como funciona o acompanhamento</h2>
    <ol class="passos">
      ${passos.map(([t, d], i) => `<li><span class="num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
    <p class="nota-passos">Duração das sessões, frequência e valores são combinados diretamente com a Carolina.</p>
  </div>
</section>

${secaoMidia()}

<!-- ESPAÇO -->
<section class="espaco sec salvia" id="espaco" aria-labelledby="h-espaco">
  <div class="wrap">
    <h2 id="h-espaco">Um consultório pensado para o acolhimento</h2>
    ${muralCompacto()}
    <p class="mais"><a class="link" href="/fotos/">Ver todas as fotos</a></p>
  </div>
</section>

<!-- CONTEÚDOS -->
<section class="blog sec papelao claro" id="blog" aria-labelledby="h-blog">
  <div class="wrap">
    <div class="topo">
      <h2 id="h-blog">Conteúdos e artigos</h2>
      <a class="link" style="color:var(--verde)" href="/blog/">Ver todos os artigos</a>
    </div>
    ${postRows(leituras)}
  </div>
</section>

${ctaBand()}
`;
  return page({
    title: 'CR Psicologia e Saúde | Psicóloga Carolina Ramos em Fortaleza',
    desc: 'Psicóloga Carolina Ramos (CRP 11/09406), Fortaleza – CE. Psicoterapia com base na Terapia Cognitivo-Comportamental, avaliação neuropsicológica e grupos, para cuidar da saúde mental. Atendimento presencial e online.',
    path: '/',
    body,
    lb: true,
    schema: [orgSchema()],
  });
}
