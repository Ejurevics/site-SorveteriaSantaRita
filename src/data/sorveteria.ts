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
    /** Só dígitos: 55 + DDD + número */
    numero: '5511983548625',
    /** Como aparece no site */
    exibicao: '(11) 98354-8625',
    mensagemPadrao: 'Olá! Vim pelo site e quero fazer um pedido na Sorveteria Santa Rita. 🍦',
  },

  /** Telefone no formato E.164 para o JSON-LD (o mesmo do WhatsApp) */
  telefoneE164: '+5511983548625',

  endereco: {
    logradouro: 'R. Bartolomeu Bueno da Silva, 50',
    bairro: 'Centro Histórico',
    cidade: 'Santana de Parnaíba',
    uf: 'SP',
    cep: '06501-080',
  },

  /** Aberto todos os dias. Os itens aparecem no site nesta ordem. */
  horarios: [
    { rotulo: 'Segunda-feira', dias: ['Monday'], abre: '11:00', fecha: '19:00' },
    {
      rotulo: 'Terça a quinta',
      dias: ['Tuesday', 'Wednesday', 'Thursday'],
      abre: '11:00',
      fecha: '20:00',
    },
    {
      rotulo: 'Sexta a domingo',
      dias: ['Friday', 'Saturday', 'Sunday'],
      abre: '11:00',
      fecha: '21:00',
    },
  ] satisfies Horario[],

  /** [PREENCHER] Faixa de preço para o JSON-LD */
  faixaDePreco: '$',
} as const;

export const enderecoCompleto = (() => {
  const e = sorveteria.endereco;
  return `${e.logradouro} – ${e.bairro}, ${e.cidade}/${e.uf} – CEP ${e.cep}`;
})();

export type Sorveteria = typeof sorveteria;
