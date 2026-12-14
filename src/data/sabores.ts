import type { ImageMetadata } from 'astro';

/**
 * Sabores exibidos na seção "Sabores". Para editar: altere, remova ou adicione itens na lista.
 *
 * [PREENCHER] Os sabores abaixo são exemplos. Troque pelo cardápio real da loja.
 *
 * Foto: enquanto um sabor não tiver foto, o site desenha uma ilustração com as cores de `cores`.
 * Para usar a foto real, salve-a em src/assets/sabores/ e importe no topo deste arquivo:
 *   import fotoMorango from '../assets/sabores/morango.jpg';
 *   { nome: 'Morango', ..., foto: fotoMorango }
 */

export const categorias = {
  frutas: 'Frutas',
  cremes: 'Cremes',
  especiais: 'Especiais',
} as const;

export type Categoria = keyof typeof categorias;

export interface Sabor {
  nome: string;
  categoria: Categoria;
  descricao: string;
  /** Cores da ilustração provisória: [bola de baixo, bola de cima] */
  cores: [string, string];
  /** Ilustração: cor do granulado (opcional) */
  granulado?: string;
  /** Ilustração: cereja no topo (opcional) */
  cereja?: boolean;
  /** Foto real do sabor (opcional; substitui a ilustração) */
  foto?: ImageMetadata;
  /** Texto alternativo da foto real */
  fotoAlt?: string;
}

export const sabores: Sabor[] = [
  {
    nome: 'Morango',
    categoria: 'frutas',
    descricao: 'Feito com a fruta de verdade, docinho e refrescante.',
    cores: ['#ff8ab4', '#f85d97'],
  },
  {
    nome: 'Limão siciliano',
    categoria: 'frutas',
    descricao: 'Azedinho na medida para os dias quentes.',
    cores: ['#fff1a8', '#ffe066'],
  },
  {
    nome: 'Manga',
    categoria: 'frutas',
    descricao: 'Cremoso, tropical e cheio de sabor.',
    cores: ['#ffc861', '#ffb347'],
  },
  {
    nome: 'Chocolate',
    categoria: 'cremes',
    descricao: 'Clássico, intenso e sempre o primeiro a acabar.',
    cores: ['#8f5b43', '#6b3f2c'],
  },
  {
    nome: 'Creme',
    categoria: 'cremes',
    descricao: 'Aquele sabor de infância, suave e aveludado.',
    cores: ['#fff4e2', '#ffe8c2'],
  },
  {
    nome: 'Flocos',
    categoria: 'cremes',
    descricao: 'Creme com raspas generosas de chocolate.',
    cores: ['#fffbf3', '#fff4e2'],
    granulado: '#5a3526',
  },
  {
    nome: 'Pistache',
    categoria: 'especiais',
    descricao: 'Pistache de verdade, para paladares exigentes.',
    cores: ['#b5d99c', '#9cc98a'],
  },
  {
    nome: 'Doce de leite com nozes',
    categoria: 'especiais',
    descricao: 'Doce de leite caseiro com pedaços crocantes.',
    cores: ['#e0a96d', '#d4925a'],
    granulado: '#6b3f2c',
  },
  {
    nome: 'Santa Rita',
    categoria: 'especiais',
    // [PREENCHER] Existe um sabor da casa? Conte aqui qual é a receita.
    descricao: 'A receita da casa, que só tem aqui. Peça para provar!',
    cores: ['#ffb8d2', '#7fdcbc'],
    granulado: '#f85d97',
    cereja: true,
  },
];
