import { existsSync } from 'node:fs';

/**
 * Sua foto, usada na primeira tela, no topo do site e na página Sobre.
 * Só aparece se o arquivo existir em public/ — sem arquivo, o site volta às
 * iniciais e nada quebra. Foto quadrada de pelo menos 400 × 400 px.
 */
const CANDIDATES = ['fotoProfissional.jpg', 'foto.jpg', 'foto.jpeg', 'foto.png', 'foto.webp'];

const file = CANDIDATES.find((f) => existsSync(`public/${f}`));

export const photoUrl: string | undefined = file
  ? `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/${file}`
  : undefined;

/** O PDF do currículo, se existir em public/cv.pdf. */
export const cvUrl: string | undefined = existsSync('public/cv.pdf')
  ? `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/cv.pdf`
  : undefined;
