// Gera os ícones (favicon, apple-touch, PWA) e a imagem de compartilhamento (Open Graph)
// a partir de SVGs desenhados aqui. Rode com `npm run imagens` depois de mudar as cores do tema.
// [PREENCHER] Quando houver logo e foto oficiais, substitua public/*.png e src/assets/og.jpg por eles.
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const raiz = new URL('../', import.meta.url);
const cores = {
  morango: '#cc2766',
  rosa: '#ffdce9',
  rosaForte: '#ff8ab4',
  casquinha: '#eab06a',
  limao: '#ffe066',
  menta: '#7fdcbc',
  baunilha: '#fffbf3',
  cacau: '#2a160e',
};

const icone = (fundoRedondo = true) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
  ${fundoRedondo ? `<circle cx="20" cy="20" r="20" fill="${cores.morango}"/>` : `<rect width="40" height="40" fill="${cores.morango}"/>`}
  <path d="M13 21 H27 L21 34 Q20 36 19 34 Z" fill="${cores.casquinha}"/>
  <circle cx="20" cy="16" r="8" fill="${cores.rosa}"/>
  <circle cx="14.5" cy="20" r="3.5" fill="${cores.rosa}"/>
  <circle cx="20" cy="21" r="3.5" fill="${cores.rosa}"/>
  <circle cx="25.5" cy="20" r="3.5" fill="${cores.rosa}"/>
  <circle cx="21" cy="8" r="2.6" fill="${cores.limao}"/>
</svg>`;

const og = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${cores.rosa}"/>
      <stop offset="1" stop-color="${cores.baunilha}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="930" cy="315" r="230" fill="#ffb8d2"/>
  <rect x="120" y="90" width="40" height="12" rx="6" fill="${cores.menta}" transform="rotate(40 140 96)"/>
  <rect x="640" y="540" width="40" height="12" rx="6" fill="${cores.limao}" transform="rotate(-20 660 546)"/>
  <rect x="1100" y="80" width="40" height="12" rx="6" fill="${cores.rosaForte}" transform="rotate(20 1120 86)"/>
  <g transform="translate(790 70) scale(1.25)">
    <path d="M60 128 H140 L104 228 Q100 236 96 228 Z" fill="${cores.casquinha}"/>
    <circle cx="100" cy="112" r="44" fill="${cores.rosaForte}"/>
    <g fill="${cores.rosaForte}">${[62, 81, 100, 119, 138].map((x) => `<circle cx="${x}" cy="136" r="13"/>`).join('')}</g>
    <circle cx="100" cy="68" r="38" fill="#fff4e2"/>
    <g fill="#fff4e2">${[70, 85, 100, 115, 130].map((x) => `<circle cx="${x}" cy="90" r="10"/>`).join('')}</g>
    <circle cx="102" cy="30" r="11" fill="#e0234e"/>
  </g>
  <text x="90" y="230" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="700" font-size="34" letter-spacing="6" fill="${cores.morango}">SORVETERIA</text>
  <text x="84" y="330" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="700" font-size="110" fill="${cores.cacau}">Santa Rita</text>
  <text x="90" y="410" font-family="Arial, sans-serif" font-size="38" fill="#7a4a35">Sabor de infância no coração</text>
  <text x="90" y="458" font-family="Arial, sans-serif" font-size="38" fill="#7a4a35">do Centro Histórico</text>
  <text x="90" y="540" font-family="Arial, sans-serif" font-weight="700" font-size="28" fill="${cores.morango}">Santana de Parnaíba · SP</text>
</svg>`;

const png = (svg, tamanho) => sharp(Buffer.from(svg)).resize(tamanho, tamanho).png().toBuffer();

await writeFile(new URL('public/favicon.svg', raiz), icone().trim() + '\n');
await writeFile(new URL('public/favicon-32.png', raiz), await png(icone(), 32));
await writeFile(new URL('public/apple-touch-icon.png', raiz), await png(icone(false), 180));
await writeFile(new URL('public/icon-512.png', raiz), await png(icone(false), 512));
await writeFile(
  new URL('src/assets/og.jpg', raiz),
  await sharp(Buffer.from(og)).jpeg({ quality: 86, mozjpeg: true }).toBuffer(),
);

console.log(
  'Imagens geradas: public/favicon.svg, favicon-32.png, apple-touch-icon.png, icon-512.png e src/assets/og.jpg',
);
