import type { ImageMetadata } from 'astro';

/**
 * Fotos da galeria.
 *
 * [PREENCHER] Todas as fotos são provisórias (ilustrações). Para usar fotos reais, salve-as em
 * src/assets/galeria/, importe no topo deste arquivo e preencha `foto` e `alt` de cada item.
 * Sugestões: fachada, balcão de sabores, casquinhas, clientes (com autorização), a praça do Centro Histórico.
 */

export interface FotoGaleria {
  /** Legenda curta mostrada sobre a foto */
  legenda: string;
  /** Texto alternativo: descreva o que aparece na foto */
  alt: string;
  foto?: ImageMetadata;
  /** Cores da ilustração provisória: [fundo, bola de baixo, bola de cima] */
  cores: [string, string, string];
  /** Ilustração provisória: casquinha ou copinho */
  formato: 'casquinha' | 'copinho';
}

export const galeria: FotoGaleria[] = [
  {
    legenda: 'Nossa fachada',
    alt: '[PREENCHER] Fachada da Sorveteria Santa Rita no Centro Histórico',
    cores: ['#ffdce9', '#ff8ab4', '#fff4e2'],
    formato: 'casquinha',
  },
  {
    legenda: 'Balcão de sabores',
    alt: '[PREENCHER] Balcão com as cubas de sorvete',
    cores: ['#dcf7ee', '#7fdcbc', '#b5d99c'],
    formato: 'copinho',
  },
  {
    legenda: 'Casquinha caprichada',
    alt: '[PREENCHER] Casquinha com duas bolas de sorvete',
    cores: ['#fff1a8', '#8f5b43', '#ffe066'],
    formato: 'casquinha',
  },
  {
    legenda: 'Clientes felizes',
    alt: '[PREENCHER] Família tomando sorvete na praça',
    cores: ['#ffe8c2', '#f85d97', '#e0a96d'],
    formato: 'copinho',
  },
  {
    legenda: 'Centro Histórico',
    alt: '[PREENCHER] Casarões coloniais do Centro Histórico de Santana de Parnaíba',
    cores: ['#b5edd9', '#fff4e2', '#ff8ab4'],
    formato: 'casquinha',
  },
];
