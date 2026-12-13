import { page } from '../components/layout.js';
import { pageHero, recortes, secaoMidia, ctaBand } from '../components/sections.js';

export function entrevistas() {
  const body = `
${pageHero({ title: 'Carolina na mídia', lead: 'Participações da psicóloga Carolina Ramos em reportagens sobre saúde mental, comportamento e sociedade.', crumbs: [{ label: 'Na mídia' }] })}

${secaoMidia({ titulo: 'Reportagens recentes', h: 'h2', mais: false, intro: false })}

<section class="midia sec pano" aria-labelledby="h-ant">
  <div class="wrap">
    <h2 id="h-ant">Participações anteriores</h2>
    ${recortes()}
  </div>
</section>

${ctaBand()}
`;
  return page({
    title: 'Carolina na mídia: reportagens e entrevistas',
    desc: 'Participações da psicóloga Carolina Ramos em reportagens do Diário do Nordeste sobre saúde mental, autismo, comportamento e escola, e entrevistas anteriores ao jornal O Povo.',
    path: '/entrevista/',
    body,
  });
}
