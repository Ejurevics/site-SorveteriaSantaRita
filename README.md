# Sorveteria Santa Rita: landing page

Protótipo da landing page da Sorveteria Santa Rita, no Centro Histórico de Santana de Parnaíba (SP).
É uma página única, feita primeiro para celular, que apresenta a sorveteria, os sabores, a galeria,
o horário e o mapa, e leva o cliente ao WhatsApp.

> **Status: demonstração.** Textos, fotos, telefone, horário e sabores são provisórios e estão
> marcados com `[PREENCHER]`. Enquanto `demo: true` (em `src/data/sorveteria.ts`), o site pede
> aos buscadores para não indexá-lo.

## Requisitos

- Node.js 26 (ver `.nvmrc`; mínimo 22.23.4)
- npm 11

## Instalação e uso

```bash
npm ci
npm run dev       # http://localhost:4321
```

| Comando                | O que faz                                                         |
| ---------------------- | ----------------------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento                                       |
| `npm run build`        | Checagem de tipos (`astro check`) e build estático em `dist/`     |
| `npm run preview`      | Serve o build localmente                                          |
| `npx wrangler dev`     | Serve `dist/` como no Cloudflare (aplica `_headers` e a 404 real) |
| `npm run lint`         | ESLint                                                            |
| `npm run format:check` | Prettier (use `npm run format` para corrigir)                     |
| `npm test`             | Testes (Vitest)                                                   |
| `npm run imagens`      | Gera favicon, ícones e a imagem de compartilhamento (`og.jpg`)    |

## Configuração

Não há variáveis de ambiente nem backend. Todo o conteúdo fica em `src/data/`:

| Arquivo                  | Conteúdo                                                                 |
| ------------------------ | ------------------------------------------------------------------------ |
| `src/data/sorveteria.ts` | Nome, WhatsApp, endereço, coordenadas, horários, domínio e o modo `demo` |
| `src/data/sabores.ts`    | Lista de sabores (nome, categoria, descrição, foto)                      |
| `src/data/galeria.ts`    | Fotos da galeria                                                         |
| `src/styles/global.css`  | Cores e fontes do tema (bloco `@theme`)                                  |

### Trocar os dados provisórios

1. Liste as pendências: `grep -rn "PREENCHER" src astro.config.mjs wrangler.jsonc scripts`.
2. Fotos: salve em `src/assets/` (por exemplo `src/assets/sabores/morango.jpg`), importe no arquivo de
   dados e preencha `foto` e `fotoAlt`/`alt`. Sem foto, o site mostra uma ilustração no lugar.
   A foto de destaque do hero é configurada no topo de `src/components/Hero.astro`.
3. Cores da marca: troque os valores do bloco `@theme` em `src/styles/global.css` e rode
   `npm run imagens` para regenerar os ícones.
4. Só depois de tudo preenchido, mude `demo` para `false` e ajuste o domínio em `astro.config.mjs`.

## Qualidade

- Lighthouse 100 em Performance, Acessibilidade, Boas práticas e SEO (celular e desktop, com `demo: false`;
  com `demo: true` o SEO cai de propósito, porque a página fica com `noindex`).
- axe (WCAG 2.1 AA): 0 violações na home (celular e desktop), com o menu aberto, com o mapa carregado e na 404.
- Segurança: CSP com hashes gerada pelo Astro (`astro.config.mjs`) e cabeçalhos em `public/_headers`.
  O único terceiro é o Google Maps, carregado só quando a pessoa clica em "Mostrar mapa".

## Estrutura

```text
public/            _headers, ícones, manifest
scripts/           gerar-imagens.mjs (ícones e og.jpg)
src/
  assets/          og.jpg e, depois, as fotos reais
  components/      seções da página (Hero, Sobre, Sabores, Galeria, Visite, Footer...)
  components/ui/   botões, ícones e ilustrações SVG
  data/            conteúdo editável
  layouts/         BaseLayout (head, SEO, header, footer)
  lib/             WhatsApp, mapa e JSON-LD (com testes)
  pages/           index, 404 e robots.txt
```

## Deploy

Cloudflare Workers (static assets), pela integração Git (Workers Builds). Configuração em
`wrangler.jsonc`. Demo no ar em
<https://site-sorveteriasantarita.enzoj.workers.dev>. Passo a passo em [docs/deploy-cloudflare.md](docs/deploy-cloudflare.md).

## Licença

Proprietária. Ver [LICENSE](LICENSE).
