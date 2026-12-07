/**
 * Desenhos dos cards de projeto, gerados em SVG no build.
 *
 * Cada projeto sem print ganha um desenho do seu tipo (painel, pipeline,
 * modelo, mapa, série). A semente vem do slug, então o desenho é sempre o
 * mesmo para o mesmo projeto e muda de um projeto para outro.
 * As cores são as variáveis do tema: acompanham claro e escuro.
 */
import type { Area } from '../consts';
import type { Lang } from '../i18n/ui';

export type Kind = 'dashboard' | 'pipeline' | 'model' | 'map' | 'series';

export const KIND_LABEL: Record<Kind, Record<Lang, string>> = {
  dashboard: { pt: 'Dashboard', en: 'Dashboard' },
  pipeline: { pt: 'Pipeline de dados', en: 'Data pipeline' },
  model: { pt: 'Machine learning', en: 'Machine learning' },
  map: { pt: 'Mapa interativo', en: 'Interactive map' },
  series: { pt: 'Série temporal', en: 'Time series' },
};

const KIND_BY_AREA: Record<Area, Kind> = {
  bi: 'dashboard',
  engineering: 'pipeline',
  ds: 'model',
  ai: 'pipeline',
};

export const kindOf = (kind: Kind | undefined, areas: readonly Area[]): Kind =>
  kind ?? KIND_BY_AREA[areas[0] ?? 'bi'];

const hash = (t: string) =>
  [...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);

const rng = (seed: number) => {
  let s = (seed % 2147483646) + 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

const I = 'var(--fg)';
const B = 'var(--bg-elev)';
const P = 'var(--bg-elev-2)';
const M = 'var(--fg-mute)';
const L = 'var(--line-strong)';

const svg = (inner: string) =>
  `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${inner}</svg>`;
const panel = `<rect x="22" y="18" width="356" height="214" rx="6" fill="${B}" stroke="${L}"/>`;
const n = (v: number) => v.toFixed(1);

type R = () => number;

const ART: Record<Kind, (r: R) => string> = {
  dashboard(r) {
    let o = panel + `<rect x="38" y="32" width="96" height="8" rx="2" fill="${I}"/><rect x="296" y="32" width="62" height="8" rx="2" fill="${L}"/>`;
    for (let k = 0; k < 3; k++) {
      const x = 38 + k * 110;
      o += `<rect x="${x}" y="52" width="100" height="44" rx="3" fill="${P}"/><rect x="${x + 10}" y="62" width="${(36 + r() * 40) | 0}" height="12" rx="2" fill="${I}"/><rect x="${x + 10}" y="80" width="${(24 + r() * 20) | 0}" height="5" rx="2" fill="${M}"/>`;
    }
    for (let k = 0; k < 8; k++) {
      const h = (24 + r() * 78) | 0;
      o += `<rect x="${40 + k * 19}" y="${216 - h}" width="13" height="${h}" fill="${k === 5 ? M : I}"/>`;
    }
    const pts: string[] = [];
    let y = 196;
    for (let k = 0; k <= 12; k++) {
      y = Math.max(118, Math.min(208, y - (r() * 26 - 9)));
      pts.push(`${n(214 + k * 12.5)},${n(y)}`);
    }
    o += `<polygon points="214,216 ${pts.join(' ')} 364,216" fill="${P}"/><polyline points="${pts.join(' ')}" fill="none" stroke="${I}" stroke-width="2.5" stroke-linejoin="round"/><line x1="38" y1="216.5" x2="364" y2="216.5" stroke="${L}"/>`;
    return svg(o);
  },

  pipeline(r) {
    const cyl = (cx: number, cy: number, w: number, h: number, f: string) =>
      `<path d="M${cx - w} ${cy - h / 2}v${h}a${w} ${n(w / 3)} 0 0 0 ${2 * w} 0v${-h}" fill="${f}" stroke="${I}" stroke-width="2"/><ellipse cx="${cx}" cy="${cy - h / 2}" rx="${w}" ry="${n(w / 3)}" fill="${f}" stroke="${I}" stroke-width="2"/>`;
    const arrow = (x1: number, y1: number, x2: number, y2: number) =>
      `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2 - 8} ${y2}" fill="none" stroke="${I}" stroke-width="2"/><path d="M${x2 - 9} ${y2 - 5}L${x2} ${y2}L${x2 - 9} ${y2 + 5}z" fill="${I}"/>`;
    let o = cyl(62, 74, 22, 34, B) + cyl(62, 160, 22, 34, B);
    o += arrow(86, 80, 150, 122) + arrow(86, 166, 150, 122);
    o += `<rect x="150" y="97" width="64" height="50" rx="4" fill="${I}"/>`;
    for (let k = 0; k < 3; k++)
      o += `<rect x="162" y="${109 + k * 10}" width="${(22 + r() * 18) | 0}" height="4" rx="2" fill="${B}"/>`;
    o += arrow(214, 122, 248, 122);
    o += `<rect x="248" y="97" width="56" height="50" rx="4" fill="${B}" stroke="${I}" stroke-width="2"/>`;
    for (let k = 0; k < 3; k++)
      o += `<rect x="258" y="${107 + k * 11}" width="36" height="6" fill="${k === 1 ? I : P}" stroke="${I}" stroke-width="1"/>`;
    o += arrow(304, 122, 330, 122);
    o += cyl(352, 126, 20, 40, B);
    for (let k = 0; k < 14; k++)
      o += `<rect x="${70 + k * 20}" y="206" width="12" height="12" rx="2" fill="${r() < 0.88 ? I : 'none'}" stroke="${I}" stroke-width="1.5"/>`;
    return svg(o);
  },

  model(r) {
    const f = (x: number) => 128 + 46 * Math.sin((x - 30) / 70);
    let p = '';
    for (let x = 22; x <= 378; x += 8) p += (x === 22 ? 'M' : 'L') + x + ' ' + n(f(x));
    let o = panel + `<path d="${p}L378 232L22 232Z" fill="${P}" opacity=".75"/>`;
    for (let k = 0; k < 72; k++) {
      const x = 40 + r() * 322;
      const y = 32 + r() * 186;
      const d = y - f(x) + (r() - 0.5) * 40;
      o +=
        d > 0
          ? `<circle cx="${n(x)}" cy="${n(y)}" r="4" fill="${I}"/>`
          : `<circle cx="${n(x)}" cy="${n(y)}" r="3.6" fill="none" stroke="${I}" stroke-width="1.6"/>`;
    }
    o += `<path d="${p}" fill="none" stroke="${B}" stroke-width="7"/><path d="${p}" fill="none" stroke="${I}" stroke-width="2.2" stroke-dasharray="7 6"/>`;
    return svg(o);
  },

  map(r) {
    const T = [[2,0],[4,0],[1,1],[3,1],[4,1],[5,1],[6,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[2,3],[3,3],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[5,4],[3,5],[4,5],[3,6],[3,7]];
    const s = 22, g = 3, x0 = 52, y0 = 25;
    const v = T.map(() => r());
    let o = panel;
    T.forEach(([c, w], k) => {
      o += `<rect x="${x0 + c * (s + g)}" y="${y0 + w * (s + g)}" width="${s}" height="${s}" rx="2" fill="${I}" fill-opacity="${(0.12 + v[k] * 0.85).toFixed(2)}"/>`;
    });
    [...v]
      .sort((a, b) => b - a)
      .slice(0, 6)
      .forEach((t, k) => {
        o += `<rect x="256" y="${46 + k * 28}" width="20" height="6" rx="2" fill="${M}"/><rect x="284" y="${44 + k * 28}" width="${(14 + t * 66) | 0}" height="10" fill="${I}" fill-opacity="${(0.12 + t * 0.85).toFixed(2)}"/>`;
      });
    return svg(o);
  },

  series(r) {
    const N = 56, split = 40;
    const X = (k: number) => 40 + (k * 320) / (N - 1);
    const pts: [number, number, number][] = [];
    let base = 172;
    for (let k = 0; k < N; k++) {
      base -= 1;
      const ys = base - 18 * Math.sin(k / 3.2);
      pts.push([X(k), ys + (r() - 0.5) * 12, ys]);
    }
    const fut = pts.slice(split);
    const up = fut.map(([x, , y], k) => `${n(x)},${n(y - 6 - k * 1.6)}`).join(' ');
    const dn = fut.map(([x, , y], k) => `${n(x)},${n(y + 6 + k * 1.6)}`).reverse().join(' ');
    let o = panel + `<polygon points="${up} ${dn}" fill="${P}"/>`;
    o += `<line x1="${n(X(split))}" y1="34" x2="${n(X(split))}" y2="216" stroke="${M}" stroke-dasharray="3 4"/>`;
    o += `<polyline points="${pts.slice(0, split + 1).map(([x, y]) => n(x) + ',' + n(y)).join(' ')}" fill="none" stroke="${I}" stroke-width="2.5" stroke-linejoin="round"/>`;
    o += `<polyline points="${n(fut[0][0])},${n(fut[0][1])} ${fut.slice(1).map(([x, , y]) => n(x) + ',' + n(y)).join(' ')}" fill="none" stroke="${I}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
    o += `<line x1="40" y1="216.5" x2="360" y2="216.5" stroke="${L}"/>`;
    for (let k = 0; k < 9; k++)
      o += `<line x1="${40 + k * 40}" y1="216" x2="${40 + k * 40}" y2="222" stroke="${M}"/>`;
    return svg(o);
  },
};

/** SVG do tipo pedido, com semente derivada do slug. */
export const art = (kind: Kind, slug: string): string => ART[kind](rng(hash(slug)));
