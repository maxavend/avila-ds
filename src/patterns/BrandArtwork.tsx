import { useId } from 'react';
import { avilaSilhouette } from '../lib/avila-symbol';
import './brand-artwork.css';

// The silhouette is the Avila symbol; all color comes from the current theme.


/** Decorative logo relief. SVG/CSS gives a shader-like field without a canvas. */
export function BrandArtwork({ animated = false, expanding = false, tone = 'light', rotation = -18, offsetX = 0 }: { animated?: boolean; expanding?: boolean; tone?: 'light' | 'deep'; rotation?: number; offsetX?: number }) {
  const uid = useId().replace(/:/g, '');
  const deep = tone === 'deep';
  return <div className="pattern-brand-art" data-tone={tone} data-animated={animated || undefined} aria-hidden="true">
    <svg viewBox="-70 -56 400 300" preserveAspectRatio="xMidYMid slice" focusable="false" aria-hidden="true">
      <defs>
        <path id={`${uid}-symbol`} d={avilaSilhouette} />
        <linearGradient id={`${uid}-backdrop`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={deep ? 'var(--avila-semantic-color-primary-background-strong)' : 'var(--avila-semantic-color-neutral-background-surface-level-0)'} />
          <stop offset="1" stopColor={deep ? 'var(--avila-semantic-color-primary-background-default)' : 'var(--avila-semantic-color-primary-background-soft)'} />
        </linearGradient>
        <linearGradient id={`${uid}-relief`} x1="0" y1="0" x2=".85" y2="1">
          <stop stopColor={deep ? 'var(--avila-semantic-color-primary-background-default)' : 'var(--avila-semantic-color-primary-background-subtle)'} />
          <stop offset=".42" stopColor={deep ? 'var(--avila-semantic-color-primary-background-default)' : 'var(--avila-semantic-color-primary-background-soft)'} />
          <stop offset="1" stopColor={deep ? 'var(--avila-semantic-color-primary-background-strong)' : 'var(--avila-semantic-color-primary-background-default)'} />
        </linearGradient>
        <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--avila-semantic-color-neutral-background-surface-level-0)" stopOpacity=".95" />
          <stop offset="1" stopColor="var(--avila-semantic-color-primary-border-default)" stopOpacity=".4" />
        </linearGradient>
        <radialGradient id={`${uid}-light`}>
          <stop stopColor="var(--avila-semantic-color-neutral-background-surface-level-0)" stopOpacity={deep ? .25 : .8} />
          <stop offset="1" stopColor="var(--avila-semantic-color-neutral-background-surface-level-0)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="-70" y="-56" width="400" height="300" fill={`url(#${uid}-backdrop)`} />
      <g transform={`translate(${130 + offsetX} 94)`}>
        <g className="pattern-brand-art-relief">
          {[1.9, 1.64, 1.38, 1.12, .86, .6].map((scale, index) => <g key={scale} transform={`rotate(${rotation})`}>
            <g className={expanding ? 'pattern-brand-art-ring' : undefined} style={expanding ? { animationDelay: `${-index * 3}s` } : undefined} transform={`scale(${scale})`} opacity={.45 + index * .1}>
            <use href={`#${uid}-symbol`} transform="translate(-130 -94)" fill={`url(#${uid}-relief)`} fillOpacity={expanding ? .22 : 1} stroke={`url(#${uid}-edge)`} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            </g>
          </g>)}
        </g>
      </g>
      <ellipse className="pattern-brand-art-light" cx="70" cy="35" rx="220" ry="165" fill={`url(#${uid}-light)`} />
    </svg>
  </div>;
}
