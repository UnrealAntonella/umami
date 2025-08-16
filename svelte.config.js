import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/kit/vite';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  // Consult https://kit.svelte.dev/docs/integrations#preprocessors
  // for more information about preprocessors
  preprocess: vitePreprocess(),

  kit: {
    adapter: adapter(),
    files: {
      appTemplate: 'svelte-src/app.html',
      routes: 'svelte-src/routes',
      hooks: {
        server: 'svelte-src/hooks.server.ts',
      },
      lib: 'svelte-src/lib',
      assets: 'public',
    },
    alias: {
      '@': 'svelte-src',
    },
  },
};

export default config;
