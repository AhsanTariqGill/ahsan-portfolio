import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO set the real domain after buying it. This value feeds canonical URLs,
// Open Graph URLs and the generated sitemap. It is intentionally a reserved,
// non-resolving placeholder, not a real domain.
export default defineConfig({
  site: 'https://pending-domain.invalid',
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [sitemap()],
  vite: {
    // A leading dot allows the domain and all of its subdomains, so a new
    // ngrok tunnel hostname keeps working after a restart. Dev and preview only.
    server: {
      allowedHosts: ['.ngrok-free.dev', '.ngrok.app', '.ngrok.io'],
    },
    preview: {
      allowedHosts: ['.ngrok-free.dev', '.ngrok.app', '.ngrok.io'],
    },
  },
});
