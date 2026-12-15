import { defineConfig } from 'astro/config';

// Rotas limpas, sem barra final (mesmo formato das URLs do site antigo no Wix).
// Redirecionamentos 301: src/data/redirects.json (URLs antigas do Wix -> novas).
import redirects from './src/data/redirects.json' with { type: 'json' };

export default defineConfig({
  site: 'https://carolinaramospsi.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  redirects: Object.fromEntries(Object.entries(redirects).map(([from, to]) => [from, { status: 301, destination: to }])),
});
