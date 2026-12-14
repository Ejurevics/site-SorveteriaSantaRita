// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // [PREENCHER] Domínio definitivo. Enquanto for demo, as URLs canônicas apontam para cá,
  // mas o site não é indexado (ver `demo` em src/data/sorveteria.ts).
  site: 'https://sorveteriasantarita.com.br',
  output: 'static',
  trailingSlash: 'never',
  // Astro 7 usa regras de espaço do JSX por padrão ('jsx'), que removem espaços entre
  // texto e elementos quando o Prettier quebra a linha. `true` comprime sem perder o espaço visível.
  compressHTML: true,
  build: {
    format: 'file',
  },
  // CSP via <meta> com hashes dos scripts/estilos do Astro. Único terceiro: o mapa do Google
  // (iframe carregado só quando a pessoa clica em "Mostrar mapa").
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        'frame-src https://www.google.com https://maps.google.com',
        "form-action 'none'",
        "base-uri 'self'",
        "object-src 'none'",
      ],
    },
  },
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('404') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
