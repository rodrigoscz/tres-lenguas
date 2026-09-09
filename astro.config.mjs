// @ts-check
import { defineConfig } from 'astro/config';

// Static site. The translation engine runs entirely in the browser,
// so there is no server and no API key ever leaves the user's machine.
//
// Served as a subdirectory of the main site rather than its own subdomain,
// so every tool builds authority on the same host instead of on four
// separate ones. A Cloudflare Worker on novasanchez.com proxies
// /tres-lenguas/* to this project's own deployment.
export default defineConfig({
  site: 'https://novasanchez.com',
  base: '/tres-lenguas',
  trailingSlash: 'always',
});
