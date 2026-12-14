import { sorveteria } from '../data/sorveteria';

/** JSON-LD do tipo IceCreamShop (schema.org) para o SEO local. */
export function jsonLdSorveteria(imagemUrl: string, siteUrl: string = sorveteria.site) {
  const { endereco, geo } = sorveteria;
  const url = siteUrl.replace(/\/$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'IceCreamShop',
    '@id': `${url}/#sorveteria`,
    name: sorveteria.nome,
    description: sorveteria.descricao,
    slogan: sorveteria.chamada,
    url: `${url}/`,
    image: imagemUrl,
    telephone: sorveteria.telefoneE164,
    priceRange: sorveteria.faixaDePreco,
    servesCuisine: 'Sorvetes',
    address: {
      '@type': 'PostalAddress',
      streetAddress: endereco.logradouro,
      addressLocality: endereco.cidade,
      addressRegion: endereco.uf,
      postalCode: endereco.cep,
      addressCountry: 'BR',
    },
    geo: { '@type': 'GeoCoordinates', latitude: geo.latitude, longitude: geo.longitude },
    openingHoursSpecification: sorveteria.horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dias,
      opens: h.abre,
      closes: h.fecha,
    })),
    sameAs: [sorveteria.instagram.url],
  };
}

/** "12:00" → "12h"; "12:30" → "12h30" */
export function formatarHora(hora: string): string {
  const [h, m] = hora.split(':');
  return m === '00' ? `${Number(h)}h` : `${Number(h)}h${m}`;
}
