import { describe, expect, it } from 'vitest';
import { sabores, categorias } from '../data/sabores';
import { sorveteria } from '../data/sorveteria';
import { formatarHora, jsonLdSorveteria } from './jsonld';
import { buscaMapa, urlMapaIncorporado } from './mapa';
import { linkWhatsApp } from './whatsapp';

describe('linkWhatsApp', () => {
  it('monta o link wa.me só com dígitos e mensagem codificada', () => {
    expect(linkWhatsApp('Oi, tudo bem?', '+55 (11) 98765-4321')).toBe(
      'https://wa.me/5511987654321?text=Oi%2C%20tudo%20bem%3F',
    );
  });
});

describe('mapa', () => {
  it('aponta para o Centro Histórico enquanto a rua não for preenchida', () => {
    expect(buscaMapa({ ...sorveteria.endereco, logradouro: 'Rua [PREENCHER], 000' })).toBe(
      'Centro Histórico, Santana de Parnaíba - SP',
    );
  });

  it('usa nome e endereço quando a rua existe', () => {
    expect(buscaMapa({ ...sorveteria.endereco, logradouro: 'Rua X, 10' })).toBe(
      'Sorveteria Santa Rita, Rua X, 10, Centro Histórico, Santana de Parnaíba - SP',
    );
  });

  it('gera URL de incorporação do Google Maps', () => {
    expect(urlMapaIncorporado('a b')).toMatch(
      /^https:\/\/www\.google\.com\/maps\?q=a%20b&.*output=embed$/,
    );
  });
});

describe('jsonLdSorveteria', () => {
  it('é do tipo IceCreamShop com endereço e horários', () => {
    const ld = jsonLdSorveteria('https://x.dev/og.jpg', 'https://x.dev/');
    expect(ld['@type']).toBe('IceCreamShop');
    expect(ld['@id']).toBe('https://x.dev/#sorveteria');
    expect(ld.address.addressLocality).toBe('Santana de Parnaíba');
    expect(ld.openingHoursSpecification.length).toBe(sorveteria.horarios.length);
  });

  it('formata horas', () => {
    expect(formatarHora('12:00')).toBe('12h');
    expect(formatarHora('09:30')).toBe('9h30');
  });
});

describe('sabores', () => {
  it('têm categoria válida e nomes únicos', () => {
    const nomes = new Set(sabores.map((s) => s.nome));
    expect(nomes.size).toBe(sabores.length);
    for (const s of sabores) expect(Object.keys(categorias)).toContain(s.categoria);
  });
});
