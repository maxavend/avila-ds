import { avilaSilhouette } from '../lib/avila-symbol';
import { colorCSS, primitives, resolvedColor, type ColorValue, type Mode } from './foundations/tokenData';

const white = colorCSS(primitives.find(token => token.path === 'Color/Neutral/White')!.value as ColorValue);

/** Trusted, code-generated SVG contents; prefixed IDs allow multiple inline specimens. */
export function brandShaderContents(mode: Mode, alternate = false, prefix = 'avila-brand') {
  const color = (role: string) => resolvedColor(`Color/Primary/${role}`, mode);
  const deep = color('Background/Strong');
  const brand = color('Background/Default');
  const soft = color('Background/Soft');
  const light = color('Text/Soft');
  const relief = [3.5, 3.02, 2.54, 2.06, 1.58, 1.1].map((scale, index) => `<g transform="scale(${scale})" opacity="${.58 + index * .065}"><use href="#symbol" transform="translate(-130 -94)" fill="url(#relief)" stroke="url(#edge)" stroke-width=".7" vector-effect="non-scaling-stroke"/></g>`).join('');
  const svg = `
    <defs>
      <path id="symbol" d="${avilaSilhouette}"/>
      <linearGradient id="background" x2=".9" y2="1"><stop stop-color="${deep}"/><stop offset=".55" stop-color="${brand}"/><stop offset="1" stop-color="${deep}"/></linearGradient>
      <linearGradient id="relief" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="${soft}"/><stop offset=".34" stop-color="${brand}"/><stop offset=".68" stop-color="${deep}"/><stop offset="1" stop-color="${brand}"/></linearGradient>
      <linearGradient id="edge" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="${white}" stop-opacity=".45"/><stop offset=".5" stop-color="${soft}" stop-opacity=".14"/><stop offset="1" stop-color="${deep}" stop-opacity=".1"/></linearGradient>
      <radialGradient id="light"><stop stop-color="${soft}" stop-opacity=".6"/><stop offset=".45" stop-color="${light}" stop-opacity=".12"/><stop offset="1" stop-color="${brand}" stop-opacity="0"/></radialGradient>
      <radialGradient id="vignette"><stop offset=".4" stop-color="${deep}" stop-opacity="0"/><stop offset="1" stop-color="${deep}" stop-opacity=".6"/></radialGradient>
    </defs>
    <rect width="900" height="600" fill="url(#background)"/>
    <g transform="translate(${alternate ? '580 350' : '360 280'}) rotate(${alternate ? 22 : -24})">${relief}</g>
    <ellipse cx="${alternate ? 650 : 200}" cy="${alternate ? 160 : 70}" rx="600" ry="420" fill="url(#light)"/>
    <rect width="900" height="600" fill="url(#vignette)"/>
  `;
  return svg.replace(/id="([^"]+)"/g, (_, id) => `id="${prefix}-${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${prefix}-${id})`)
    .replaceAll('href="#symbol"', `href="#${prefix}-symbol"`);
}

/** Static image variants exercise Image's actual load/reveal lifecycle. */
export function brandShaderImage(mode: Mode, alternate = false) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">${brandShaderContents(mode, alternate)}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
