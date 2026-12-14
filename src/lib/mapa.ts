import { sorveteria } from '../data/sorveteria';

interface Endereco {
  logradouro: string;
  bairro: string;
  cidade: string;
  uf: string;
}

/** Texto de busca do mapa. Enquanto a rua não for preenchida, aponta para o Centro Histórico. */
export function buscaMapa(endereco: Endereco = sorveteria.endereco): string {
  const local = `${endereco.bairro}, ${endereco.cidade} - ${endereco.uf}`;
  return endereco.logradouro.includes('PREENCHER')
    ? local
    : `${sorveteria.nome}, ${endereco.logradouro}, ${local}`;
}

/** URL do Google Maps incorporado (não exige chave de API). */
export function urlMapaIncorporado(busca: string = buscaMapa()): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(busca)}&hl=pt-BR&z=17&output=embed`;
}

/** Link para abrir a rota no app do Google Maps. */
export function urlComoChegar(busca: string = buscaMapa()): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(busca)}`;
}
