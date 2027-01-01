// @ts-check

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import typo from './typo.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://iegogalaxy.fr',
  vite: {
    plugins: [tailwindcss()],
    // Autorise les hôtes des tunnels de prévisualisation (cloudflared, etc.).
    server: { allowedHosts: true },
    preview: { allowedHosts: true },
  },
  integrations: [react(), mdx(), sitemap(), typo()],
  output: 'static',
  compressHTML: false,
});