# Arquitectura

```text
Figma ──► src/design-tokens/figma/*.tokens.json ──► npm run tokens ──► avila-tokens.css + tailwind-theme.css
                                                                              │
                         src/styles/ (CSS no expresable en utilidades) ───────┤
                                                                              ▼
                              src/components/<Grupo>/<Componente>/ ──► src/components/index.ts
                                                                              │
                                                                   *.stories.tsx (Storybook)
```

| Capa | Ubicación | Responsabilidad |
| --- | --- | --- |
| Snapshot | `src/design-tokens/figma/` | Variables y estilos del Figma en DTCG. Fuente verificada de los valores de Figma. |
| Extensiones locales | `src/design-tokens/local.tokens.json`, `semantic-overrides.json` | Valle 25, paleta Slate para Base y ajustes de aliases solicitados, separados del snapshot y pendientes de sincronización con Figma. |
| Tokens generados | `src/design-tokens/avila-tokens.css`, `tailwind-theme.css` | Variables `--avila-*` por modo y utilidades Tailwind. No se editan. |
| Estilos | `src/index.css`, `src/styles/` | Entrada de Tailwind, motion y reglas que necesitan selectores (`.t-toggle-track[data-on]`, transiciones). |
| Componentes | `src/components/<Grupo>/<Componente>/` | UI, átomos y hooks internos. |
| API pública | `src/components/index.ts` | Lista explícita de exports. |
| Documentación ejecutable | `src/**/*.stories.tsx`, `src/**/*.mdx`, `src/docs/` | Ejemplos, controles, guías editoriales y encabezado compartido. |
| Scripts | `scripts/` | `build-tokens.mjs` (generador), `check-tokens.mjs` (contrato), `tokens-lib.mjs` (compartido). |

## Estilos

`src/index.css` declara las capas, carga Tailwind, los dos CSS generados y `src/styles/`. Los componentes usan utilidades Tailwind con nombres del Figma (`bg-primary-background-default`, `rounded-medium`, `text-body-base`, `shadow-elevation-down-s`). Se usa CSS propio solo para lo que no cabe en una utilidad: animaciones, selectores por atributo o estados compuestos. Ese CSS también consume `var(--avila-*)`.

`cn()` (`src/lib/utils.ts`) combina clases con `tailwind-merge`, configurado para reconocer los estilos de texto del Figma (`TEXT_STYLES`) y `font-regular`.

## Movimiento

`styles/motion/tokens.css` declara la escala compartida y los ajustes por componente; `recipes.css` define los comportamientos de movimiento y `design-system.css` las adapta a la anatomía del DS. `useDropdownPresence` y `waitForCssMotion` coordinan montaje, salida y cancelación desde las transiciones CSS reales. No hay una dependencia de animación JavaScript. Esta extensión es independiente del snapshot de Figma. Ver [movimiento](motion.md).

## Temas

`data-brand` (`avila`/`base`) y `data-appearance` (`light`/`dark`) seleccionan el modo de Semantic en cualquier elemento. El modo predeterminado (Avila claro) usa `:where(:root)`, así que cualquier frontera explícita lo reemplaza. Los componentes no conocen el tema: consumen roles semánticos.

## Límites

- Los átomos, el registro de iconos y los hooks de presencia se quedan junto al componente que los usa. Una primitiva se comparte solo cuando dos componentes la necesitan.
- El repositorio no publica un paquete npm: `src/components/index.ts` es la entrada de código fuente y Storybook la superficie de consumo.
