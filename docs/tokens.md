# Tokens

La fuente verificada de los tokens es el archivo Figma [Ávila Design System (Community)](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/Avila-Design-System--Community-), sincronizado el 26 de octubre de 2026. Las adiciones y decisiones locales solicitadas se registran por separado: complementan los valores efectivos sin modificar ese snapshot ni su huella.

```text
Figma (Primitive + Semantic, 4 modos)
  → src/design-tokens/figma/*.tokens.json   snapshot DTCG 2025.10 (fuente en el repo)
  + src/design-tokens/local.tokens.json     extensiones Primitive locales
  + src/design-tokens/semantic-overrides.json alias Semantic locales por modo
  → npm run tokens                          scripts/build-tokens.mjs
  → src/design-tokens/avila-tokens.css      variables --avila-* por modo (generado)
  → src/design-tokens/tailwind-theme.css    utilidades Tailwind con nombres del Figma (generado)
```

No edites los archivos generados. Los cambios del snapshot se sincronizan desde Figma. Las decisiones locales explícitas se registran en los archivos de extensión correspondientes; después ejecuta `npm run tokens` para regenerar CSS y referencias efectivas.

## Colecciones

| Colección | Contenido | Uso |
| --- | --- | --- |
| **Primitive** (193, modo Root) | Rampas de color (Neutral, Blue, Valle, Green, Yellow, Orange, Red, Purple, Transparent), Spacing 0–128 y negativos, Radius, Blur, Stroke, familias, pesos, tamaños e interlineados. | Solo como valor de los semánticos. No se usan en componentes. |
| **Semantic** (153 × 4 modos) | Color por intención (Primary, Neutral, Info, Success, Warning, Caution, Danger, Accent, Effect), Spacing (14 roles), Radius (7 roles), Blur, familia y pesos. | Todo el código de componentes. |
| **Styles** | Estilos de texto (Display, Headline, Body, UI) y de efecto (Focus, Elevation, Blur). | Utilidades `text-*` y `shadow-*`. |

Las 86 variables `Legacy/*` del Figma están ocultas de publicación y no se exportan. Sus equivalencias se documentan en [Migración](#migración-desde-los-nombres-anteriores).

## Temas

Semantic tiene cuatro modos. Cada frontera de tema declara **ambos** atributos:

```html
<html data-brand="avila" data-appearance="light">   <!-- predeterminado -->
<section data-brand="base" data-appearance="dark">  <!-- subárbol con otro tema -->
```

| Modo | `data-brand` | `data-appearance` | Primary |
| --- | --- | --- | --- |
| Avila (predeterminado) | `avila` | `light` | Valle 600 |
| Base | `base` | `light` | Blue 600 |
| Avila Dark | `avila` | `dark` | Valle 300 · texto Valle 300 |
| Base Dark | `base` | `dark` | Blue 300 · texto Blue 300 |

Sin atributos se aplica Avila claro. Los temas se pueden anidar: las utilidades leen las variables semánticas en el propio elemento, no en `:root`.

## Cómo consumirlos

**Tailwind (preferido).** La utilidad repite la ruta del Figma sin el prefijo `Color/`:

| Figma | Utilidad | Variable CSS |
| --- | --- | --- |
| `Color/Primary/Background/Default` | `bg-primary-background-default` | `--avila-semantic-color-primary-background-default` |
| `Color/Neutral/Text/State/Disabled` | `text-neutral-text-state-disabled` | `--avila-semantic-color-neutral-text-state-disabled` |
| `Color/Neutral/Background/Surface/Level 1` | `bg-neutral-background-surface-level-1` | `--avila-semantic-color-neutral-background-surface-level-1` |
| `Radius/Medium` | `rounded-medium` | `--avila-semantic-radius-medium` |
| `Spacing/Medium` | `gap-medium`, `p-medium` | `--avila-semantic-spacing-medium` |
| `Body/Base/*` | `text-body-base` + `font-regular` / `font-medium` / `font-semibold` | `--avila-text-body-base-regular` (shorthand `font`) |
| `elevation/down/s` | `shadow-elevation-down-s` | `--avila-effect-elevation-down-s` |
| `focus` | `shadow-focus` | `--avila-effect-focus` |

La paleta, radios, sombras, blur y tamaños por defecto de Tailwind están desactivados (`--color-*: initial`, etc.): una utilidad fuera del sistema no genera CSS. La escala numérica de espaciado se mantiene sobre la base de 4 px (`p-4` = 16 px).

**CSS.** Usa `var(--avila-semantic-*)` para valores y `var(--avila-effect-*)` o `var(--avila-text-*)` para estilos compuestos.

## Reglas de elección

- Elige por intención: **Primary** es la marca (cambia con el tema) e **Info** es el azul informativo (no cambia).
- **Text** se usa también para iconos; no existen tokens Icon.
- Superficies: **Level 0** para campos y contenido sobre el lienzo; **Level 1** para elementos elevados (Toast, Dropdown, Calendar, Notification, Image Card); **Canvas** para el fondo de la aplicación.
- Estados: un estado nuevo no exige un token nuevo. Hover y Pressed de fondo usan `State/Hover` y `State/Pressed`; los estados suaves usan `Subtle` (hover) y `Soft` (pressed), como en Action Icon y Button Secondary.
- Radios: **Medium** (12 px) para botones e inputs, **Small** (8 px) para controles compactos, **Full** para círculos.
- Crea una variable solo si representa una decisión compartida con usos reales. Las adiciones locales pendientes de Figma deben quedar separadas y documentadas; no se incorporan a la huella verificada como si ya pertenecieran al archivo de diseño.

## Sincronizar desde Figma

1. Lee las variables del archivo (Plugin API o export de variables) y actualiza `src/design-tokens/figma/*.tokens.json`. Conserva el formato DTCG: color como objeto `srgb` con `hex`, dimensiones como `{ value, unit }` y alias como `{Color.Blue.600}`.
2. Ejecuta `npm run tokens`.
3. `npm run check:tokens` compara la huella del snapshot (346 variables, hash FNV-1a) con la calculada en Figma. Si el cambio es intencional, actualiza `FIGMA` en `scripts/check-tokens.mjs` con la huella nueva del archivo.

## Migración desde los nombres anteriores

El export anterior (`figma-tokens.css`, archivo `vJS4Ozok1qKFmRoBbtlNda`), `export-corrections.css` y `legacy-utility-bridge.css` se retiraron. Equivalencias aplicadas:

| Antes | Ahora |
| --- | --- |
| `data-theme="avila\|base"` | `data-brand` + `data-appearance` |
| `--color-theme-*`, utilidades `primary-bg-*` | `primary-background-*` |
| `secondary-*` en controles (inputs, Checkbox, Radio, Switch, Tabs, ToggleButton) | `primary-*`, como en Figma |
| `secondary-*` en Badge, Chip, IconBox y Avatar | `info-*` |
| `*-bg-action-hover` / `-pressed` | `*-background-state-hover` / `-pressed` |
| `*-bg-action-soft-hover` / `-soft-pressed` | `*-background-subtle` / `*-background-soft` |
| `neutral-*-action-disabled` | `neutral-*-state-disabled` |
| `neutral-bg-surface-level-2` | `neutral-background-surface-level-0` |
| `neutral-text-strong` | `neutral-text-headline` |
| `*-softest` | `*-subtle` |
| `rounded-input-default`, `rounded-button-default` | `rounded-medium` |
| `rounded-container-sm` / `-md` / `-base` | `rounded-small` / `rounded-base` / `rounded-large` |
| `text-xs` / `text-sm` / `text-base` / `text-xl` | `text-body-caption` / `text-body-small` / `text-body-base` / `text-headline-h3` |
| `shadow-card-overlay-s` / `-m`, `shadow-overlay-l` | `shadow-elevation-down-s` / `-m` / `-l` |
| `shadow-card-active-ring`, `ring-focus-primary` | `shadow-focus`, `ring-effect-focus` |
| `--size-space-*`, `--size-radius-*`, `--typography-*` | `--avila-primitive-*` o `--avila-semantic-*` |

`npm run check:tokens` rechaza estos nombres antiguos en `src/`.

## Referencia visual en Storybook

Foundations separa **Colors**, **Typography**, **Spacing**, **Radius**, **Elevation** y **Motion**. **Design tokens** mantiene el contrato de consumo, los atributos de tema, su comparación y el proceso de actualización. La antigua URL de Gallery sigue abriendo la comparación de temas.

Las muestras de `src/docs/foundations/` leen los valores efectivos del snapshot DTCG junto a las extensiones locales y los overrides semánticos. El explorador de color resuelve los alias de los cuatro modos, conserva alfa y permite copiar HEX o variables CSS. Typography muestra las métricas y pesos de los estilos compuestos; Spacing, Radius, sombras y Blur se generan desde sus colecciones. Motion distingue las opciones de implementación de los tokens publicados.

## Extensiones locales

`src/design-tokens/local.tokens.json` contiene adiciones solicitadas que aún no forman parte del snapshot verificado de Figma. El generador las emite en un bloque separado de primitivas; no pueden sobrescribir rutas existentes y no cambian la huella de Figma. Valle 25 (`#f7fdf9`) se añadió el 2026-10-27: mezcla al 50 % en sRGB de Valle 50 y White, redondeada a canales de 8 bits. Se muestra antes de Valle 50 y está disponible como `--avila-primitive-color-valle-25`; no se introdujo un rol semántico nuevo.


### Overrides semánticos por modo

`src/design-tokens/semantic-overrides.json` registra los aliases locales de roles ya existentes. Su objeto `modes` usa los mismos identificadores de tema (`avila`, `base`, `avila-dark`, `base-dark`); cada entrada conserva la jerarquía DTCG y contiene `$type`, `$value` y una descripción de la decisión. Solo admite rutas semánticas existentes, conservando el tipo de color y apuntando mediante alias a un color Primitive de la paleta. No permite introducir un rol nuevo ni un color literal.

El 27 de octubre de 2026 se solicitó aclarar de nuevo **Primary / Text / Subtle** y distinguir los bordes de marca en los modos claros:

| Modo | Text / Soft | Text / Subtle | Border / Soft | Border / Subtle |
| --- | --- | --- | --- | --- |
| Avila claro | Valle 700, sin cambios | Valle 500 | Valle 400 | Valle 200 |
| Base claro | Blue 700, sin cambios | Blue 500 | Blue 400 | Blue 200 |
| Avila Dark | Valle 300 | Valle 200 | Valle 300 | Valle 200 |
| Base Dark | Blue 300 | Blue 200 | Blue 300 | Blue 200 |

Los textos y bordes Primary oscuros conservan el snapshot; los fondos sólidos siguen la adaptación pastel descrita más abajo. En claro, Text Subtle 500 se reserva para texto grande o decorativo: el checker exige al menos 3:1 sobre White. Default y Soft conservan al menos 4.5:1 para lectura y texto pequeño. Los bordes pasan de Strong 900 a Default 600, Soft 400 y Subtle 200; Soft y Subtle no se usan como único indicador de foco o de un control.

Las utilidades y variables de esos tres roles consumen automáticamente los aliases efectivos. La documentación y el CSS generado resuelven la misma capa. Esta decisión no cambia los nombres de los tokens ni otras intenciones; la adaptación Neutral de Base se describe a continuación.

`scripts/tokens-lib.mjs` mantiene dos contratos: `loadTokens()` devuelve el snapshot puro para validar su huella; `loadEffectiveTokens()` combina Primitive, adiciones locales y aliases efectivos. `tokenData.ts` aplica los mismos overrides en las referencias de Storybook.

`npm run check:tokens` verifica los tres roles Primary solicitados, la progresión de luminosidad de los bordes y el contraste según el uso del texto. Su lista de cambios permitidos incluye también los aliases numéricos Neutral de Base y Base Dark hacia Slate; los demás roles permanecen intactos salvo los fondos oscuros y el contraste de la adaptación pastel descrita a continuación. Las pruebas de la referencia contrastan todos los colores de los cuatro modos con el CSS generado.

Al sincronizar esta decisión con Figma, actualiza primero el snapshot y su huella desde el archivo de diseño; retira después el override local equivalente para no mantener una excepción redundante. La huella actual del snapshot permanece en `5825f3e0`.


### Neutrals de Base: Slate

El 27 de octubre de 2026 se solicitó que **Base** y **Base Dark** utilicen Slate en sus roles Neutral. `local.tokens.json` añade once colores sRGB opacos con los valores canónicos solicitados; Valle 25 se mantiene intacto. La capa local contiene ahora doce primitivas en total y sigue separada de las 193 primitivas verificadas de Figma.

| Stop | Slate HEX | Variable Primitive |
| --- | --- | --- |
| 50 | `#f8fafc` | `--avila-primitive-color-slate-50` |
| 100 | `#f1f5f9` | `--avila-primitive-color-slate-100` |
| 200 | `#e2e8f0` | `--avila-primitive-color-slate-200` |
| 300 | `#cbd5e1` | `--avila-primitive-color-slate-300` |
| 400 | `#94a3b8` | `--avila-primitive-color-slate-400` |
| 500 | `#64748b` | `--avila-primitive-color-slate-500` |
| 600 | `#475569` | `--avila-primitive-color-slate-600` |
| 700 | `#334155` | `--avila-primitive-color-slate-700` |
| 800 | `#1e293b` | `--avila-primitive-color-slate-800` |
| 900 | `#0f172a` | `--avila-primitive-color-slate-900` |
| 950 | `#020617` | `--avila-primitive-color-slate-950` |

Los overrides se limitan a rutas `Color/Neutral/*` cuyo alias original del snapshot apunta a un stop numérico de `Color/Neutral`. Cada una conserva el mismo número al pasar a `Color/Slate`: por ejemplo, Neutral Text Default de Base usa Slate 600; en Base Dark usa Slate 200. Son 18 aliases en Base y 20 en Base Dark, ya que las dos superficies oscuras también remiten a stops numéricos.

Los aliases White, Black y Transparent no cambian. Las superficies Level 0 y Level 1 de Base claro siguen siendo White; en Base Dark pasan a Slate 800 y Slate 700 respectivamente. Avila y Avila Dark conservan su familia Neutral original. Los tres overrides Primary claros ya existentes (Text Subtle 500, Border Soft 400 y Border Subtle 200) se mantienen.

No se introducen nombres semánticos nuevos: `text-neutral-text-default`, `bg-neutral-background-canvas` y las demás utilidades Neutral responden a los valores efectivos del modo seleccionado. El generador, el resolver de documentación y los guards comparten esta misma capa local, pendiente de sincronizar con Figma. La huella verificada continúa en `5825f3e0`.

Los guards fijan los once HEX de Slate y su progresión de luminosidad, verifican el mismo stop en cada alias y rechazan cambios fuera de la lista permitida. Text Default y Soft se comprueban sobre Canvas y Surface Level 0/1: el contraste mínimo medido es **6.92:1 en Base** y **6.97:1 en Base Dark**, por encima de 4.5:1 para texto de lectura. Los estados deshabilitados mantienen sus stops originales y se revisan por separado del texto de lectura.


### Pasteles en los modos oscuros

Los modos Avila Dark y Base Dark usan fondos sólidos Default 300, Hover 200 y Pressed 100 en Primary, Info, Success, Warning, Caution, Danger y Accent. Neutral usa 200, 100 y 50; Primary Strong usa 200. Text Contrast pasa a Neutral 900 o Slate 900 para que las etiquetas y los iconos de los controles sólidos conserven contraste. Las superficies Canvas, Level 0/1, los fondos Soft/Subtle y los textos de feedback conservan su jerarquía oscura. El fondo translúcido fuerte del Tooltip usa White 900.

La adaptación se registra como aliases locales en `semantic-overrides.json`, sin modificar el snapshot de Figma ni las rampas primitivas. El checker verifica al menos 4.5:1 para Text Contrast sobre los fondos Default, Hover y Pressed de ambas marcas oscuras. Impacto patch, sin cambios de nombres ni API.

Login conserva un panel profundo para los textos blancos solicitados: su receta usa Primary Background Subtle y Neutral Text Headline en dark, y Primary Background Strong y Neutral Text Contrast en claro. Los descendientes heredan ese color. Las etiquetas Warning de Badge y Chip también resuelven su contraste según la frontera de tema, manteniendo el aspecto claro y usando texto oscuro sobre los nuevos pasteles.
