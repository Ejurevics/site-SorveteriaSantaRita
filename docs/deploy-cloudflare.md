# Deploy no Cloudflare Workers (Workers Builds)

O site é estático: o Cloudflare roda `npm run build` e publica a pasta `dist/` como static assets
de um Worker, sem código de servidor. O plano gratuito cobre esse uso.

## 1. Conectar o repositório

1. No painel do Cloudflare: **Workers & Pages → Create → Import a repository**.
2. Autorize o app do Cloudflare no GitHub e libere o acesso ao repositório (privado) deste site.
3. Configure:

   | Campo             | Valor                                                            |
   | ----------------- | ---------------------------------------------------------------- |
   | Project name      | `site-sorveteriasantarita` (igual ao `name` do `wrangler.jsonc`) |
   | Production branch | `main`                                                           |
   | Build command     | `npm run build`                                                  |
   | Deploy command    | `npx wrangler deploy`                                            |
   | Root directory    | `/`                                                              |

4. Em **Settings → Builds → Variables**, defina `NODE_VERSION` = `26` se o build reclamar da versão
   do Node (o build também lê o `.nvmrc`).
5. Salve e faça o deploy. O site fica em `https://site-sorveteriasantarita.<subdominio>.workers.dev`.

A partir daí, cada push na `main` publica uma nova versão. Para ter prévias das outras branches,
ative **Builds for non-production branches** (cada branch ganha uma URL de prévia).

## 2. Conferir depois do deploy

- `/` abre com status 200 e `/qualquer-coisa` mostra a página 404 com status 404.
- Os cabeçalhos de `public/_headers` aparecem na resposta (`curl -I https://...workers.dev`).
- `/robots.txt` mostra `Disallow: /` enquanto `demo: true`.

## 3. Domínio próprio (quando sair da demonstração)

1. Adicione o domínio ao Cloudflare (Websites → Add a domain) e troque os nameservers no registro.br.
2. Descomente `routes` em `wrangler.jsonc` com o domínio.
3. Atualize `site` em `astro.config.mjs` e em `src/data/sorveteria.ts`, mude `demo` para `false`
   e faça o push.

## 4. Push na `main` não gera build

Se um merge na `main` não aparece em **Deployments** (e o commit no GitHub não ganha check do
Cloudflare), o Cloudflare não está recebendo os pushes. Aconteceu ao mudar o Worker de conta:

1. Em <https://github.com/settings/installations>, abra **Cloudflare Workers and Pages → Configure**
   e confirme que o repositório está liberado em **Repository access**.
2. No Worker, em **Settings → Build → Git repository**, desconecte e conecte o repositório de novo
   (branch `main`).
3. Reconectar não refaz o último commit: o próximo push na `main` é que dispara o build.
