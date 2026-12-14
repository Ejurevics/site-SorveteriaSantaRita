/**
 * Dados da Sorveteria Santa Rita: fonte única para o site inteiro (textos, rodapé, mapa e JSON-LD).
 *
 * Tudo marcado com [PREENCHER] é provisório e precisa ser trocado por dados reais
 * antes de o site sair do modo demonstração. Para listar as pendências:
 *   grep -rn "PREENCHER" src
 */

/** Dia da semana no formato do schema.org (openingHoursSpecification). */
export type DiaSemana =
  'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface Horario {
  /** Como aparece no site, ex.: "Terça a sexta" */
  rotulo: string;
  dias: DiaSemana[];
  /** HH:MM, 24h */
  abre: string;
  fecha: string;
}

export const sorveteria = {
  nome: 'Sorveteria Santa Rita',
  /** Frase de efeito do hero */
  chamada: 'Sabor de infância no coração do Centro Histórico',
  descricao:
    'Sorveteria familiar no Centro Histórico de Santana de Parnaíba (SP). Há mais de 20 anos servindo sorvetes de frutas, cremes e sabores especiais com atendimento caprichado.',

  /** Da bio do Instagram (dez/2026): "Há 21 anos oferecendo uma variedade de sabores!" */
  anosDeHistoria: 21,

  /**
   * Modo demonstração: enquanto for true, o site pede aos buscadores para não indexar
   * (meta robots + robots.txt). Mude para false só depois de trocar todos os [PREENCHER].
   */
  demo: true,

  /** [PREENCHER] Domínio definitivo (a bio do Instagram cita sorveteriasantarita.com.br) */
  site: 'https://sorveteriasantarita.com.br',

  instagram: {
    usuario: 'santaritasorveteria',
    url: 'https://www.instagram.com/santaritasorveteria/',
  },

  whatsapp: {
    /** [PREENCHER] Só dígitos: 55 + DDD + número. Este é um número fictício. */
    numero: '5511900000000',
    /** [PREENCHER] Como aparece no site */
    exibicao: '(11) 90000-0000',
    mensagemPadrao: 'Olá! Vim pelo site e quero fazer um pedido na Sorveteria Santa Rita. 🍦',
  },

  /** [PREENCHER] Telefone no formato E.164 para o JSON-LD (pode ser o mesmo do WhatsApp) */
  telefoneE164: '+5511900000000',

  endereco: {
    /** [PREENCHER] Rua e número */
    logradouro: 'Rua [PREENCHER], 000',
    bairro: 'Centro Histórico',
    cidade: 'Santana de Parnaíba',
    uf: 'SP',
    /** [PREENCHER] */
    cep: '06500-000',
  },

  /** [PREENCHER] Coordenadas da loja (Google Maps → botão direito no ponto → copiar). Hoje: Centro Histórico. */
  geo: { latitude: -23.4446, longitude: -46.9177 },

  /** [PREENCHER] Horários reais (o Instagram tem um destaque "Horários") */
  horarios: [
    {
      rotulo: 'Terça a sexta',
      dias: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      abre: '12:00',
      fecha: '20:00',
    },
    { rotulo: 'Sábado e domingo', dias: ['Saturday', 'Sunday'], abre: '11:00', fecha: '21:00' },
  ] satisfies Horario[],
  /** [PREENCHER] Dia de folga */
  fechado: 'Segunda-feira',

  /** [PREENCHER] Faixa de preço para o JSON-LD */
  faixaDePreco: '$',
} as const;

export const enderecoCompleto = (() => {
  const e = sorveteria.endereco;
  return `${e.logradouro} – ${e.bairro}, ${e.cidade}/${e.uf} – CEP ${e.cep}`;
})();

export type Sorveteria = typeof sorveteria;
