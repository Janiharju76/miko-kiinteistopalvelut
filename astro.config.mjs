// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` = sivuston lopullinen osoite. Käytetään hakukoneiden sivukartassa
// ja jakolinkeissä. Vaihda, jos domain muuttuu.
export default defineConfig({
  site: 'https://mikopalvelut.fi',
  integrations: [sitemap()],
});
