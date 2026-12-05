// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://mgmoves.co.uk/',
  integrations: [react(), markdoc(), keystatic(), sitemap({
    customPages: [
      'https://mgmoves.co.uk/',
      'https://mgmoves.co.uk/services',
      'https://mgmoves.co.uk/contact',
      'https://mgmoves.co.uk/coverage'
    ],
  })],
  output: 'server',
  adapter: netlify({
    edgeMiddleware: false,
    devFeatures: false,
  }),
  vite: {
    plugins: [tailwindcss()]
  }
});