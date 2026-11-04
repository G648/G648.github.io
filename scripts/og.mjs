/**
 * Gera public/og.png — a imagem que aparece quando alguém cola o link
 * do seu site no LinkedIn, WhatsApp, Slack ou Twitter.
 *
 * Rode de novo sempre que mudar seu nome ou cargo em src/consts.ts:
 *   npm run og
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Lê nome e cargo de src/consts.ts sem precisar compilar TypeScript. */
async function readSite() {
  const src = await readFile(path.join(root, 'src/consts.ts'), 'utf8');

  const name = src.match(/name:\s*'([^']+)'/)?.[1] ?? 'Seu Nome';
  const roleBlock = src.match(/role:\s*\{\s*pt:\s*'([^']+)'/)?.[1] ?? '';
  const github = src.match(/github:\s*'([^']+)'/)?.[1] ?? '';

  return { name, role: roleBlock, github };
}

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Quebra o texto em linhas de no máximo `max` caracteres. */
function wrap(text, max) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > max) {
      if (line) lines.push(line.trim());
      line = w;
    } else {
      line += ' ' + w;
    }
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

const { name, role, github } = await readSite();

const W = 1200;
const H = 630;
const BG = '#070a10';
const FG = '#e9edf4';
const DIM = '#9ba7b9';
const ACCENT = '#5b9dff';
const SIGNAL = '#3ddc97';

const roleLines = wrap(role, 46).slice(0, 3);
const bars = [
  { x: 0, h: 54 },
  { x: 1, h: 96 },
  { x: 2, h: 72 },
  { x: 3, h: 138 },
  { x: 4, h: 112 },
  { x: 5, h: 178 },
];

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.20"/>
      <stop offset="60%" stop-color="${ACCENT}" stop-opacity="0"/>
    </linearGradient>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="#1e2634" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)" opacity="0.55"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect x="0" y="0" width="${W}" height="6" fill="${ACCENT}"/>

  <!-- marca -->
  <rect x="80" y="76" width="56" height="56" rx="14" fill="${ACCENT}"/>
  <g stroke="${BG}" stroke-width="4.4" stroke-linecap="round">
    <path d="M96 118v-12"/>
    <path d="M108 118V90"/>
    <path d="M120 118v-20"/>
  </g>

  <!-- nome -->
  <text x="80" y="268" fill="${FG}" font-family="Segoe UI, Arial, sans-serif"
        font-size="76" font-weight="700" letter-spacing="-2.6">${esc(name)}</text>

  <!-- cargo -->
  ${roleLines
    .map(
      (l, i) =>
        `<text x="80" y="${330 + i * 42}" fill="${DIM}" font-family="Segoe UI, Arial, sans-serif" font-size="31" font-weight="400">${esc(l)}</text>`
    )
    .join('\n  ')}

  <!-- rodapé -->
  <rect x="80" y="${H - 108}" width="${W - 160}" height="1" fill="#1e2634"/>
  <circle cx="86" cy="${H - 66}" r="6" fill="${SIGNAL}"/>
  <text x="104" y="${H - 59}" fill="${DIM}" font-family="Consolas, monospace"
        font-size="25">github.com/${esc(github)}</text>

  <!-- gráfico decorativo -->
  <g transform="translate(${W - 300}, ${H - 150})">
    ${bars
      .map(
        (b) =>
          `<rect x="${b.x * 38}" y="${-b.h}" width="20" height="${b.h}" rx="5" fill="${
            b.x === bars.length - 1 ? SIGNAL : ACCENT
          }" opacity="${b.x === bars.length - 1 ? 0.95 : 0.3 + b.x * 0.1}"/>`
      )
      .join('\n    ')}
  </g>
</svg>`;

const out = path.join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);

const bytes = (await readFile(out)).length;
console.log(`og.png gerado (${W}x${H}, ${(bytes / 1024).toFixed(0)} KB)`);
console.log(`   nome: ${name}`);
console.log(`   cargo: ${role.slice(0, 60)}${role.length > 60 ? '...' : ''}`);
