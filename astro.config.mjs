import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.ahsantariq.dev',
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
