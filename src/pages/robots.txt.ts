import type { APIRoute } from 'astro';
import { sorveteria } from '../data/sorveteria';

/** Em modo demonstração bloqueia os buscadores; depois libera e aponta o sitemap. */
export const GET: APIRoute = ({ site }) => {
  const corpo = sorveteria.demo
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`;
  return new Response(corpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
