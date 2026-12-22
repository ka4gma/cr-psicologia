import { defineConfig } from 'astro/config';

// Rotas limpas, sem barra final (mesmo formato das URLs do site antigo no Wix).
// Redirecionamentos 301: src/data/redirects.json (URLs antigas do Wix -> novas).
import redirects from './src/data/redirects.json' with { type: 'json' };

import react from '@astrojs/react';
import wix from '@wix/astro';
import wixPages from '@wix/astro-pages';
import wixHostingAdapter from '@wix/astro-wix-hosting-adapter';

export default defineConfig({
  site: 'https://www.carolinaramosneuropsi.com.br',
  trailingSlash: 'never',
  build: { format: 'file' },
  redirects: Object.fromEntries(Object.entries(redirects).map(([from, to]) => [from, { status: 301, destination: to }])),
  integrations: [react(), wix(), wixPages()],
  adapter: wixHostingAdapter(),

  image: {
    domains: ['static.wixstatic.com'],
  },

  output: 'server',
});