// @ts-check
import { defineConfig } from 'astro/config';

// Static site. The translation engine runs entirely in the browser,
// so there is no server and no API key ever leaves the user's machine.
export default defineConfig({
  site: 'https://rodrigoscz.github.io',
});
