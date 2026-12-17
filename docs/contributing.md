# Contribuir

Mantén cada cambio acotado y actualiza en el mismo cambio la UI, su story y su documentación.

## Voz y redacción

Escribe como si le explicaras el componente a alguien de tu equipo.

- Empieza por lo útil: para qué sirve, cuándo usarlo y qué hay que conectar.
- Usa frases cortas, verbos directos y palabras habituales. «Usa» antes que «consume»; «cómo funciona» antes que «contrato de comportamiento».
- Incluye ejemplos concretos. «Eliminar proyecto» explica más que «acción con intención destructiva».
- Quita las introducciones que repiten el título, los adjetivos sin información y las invitaciones genéricas a explorar.
- Mantén las advertencias que cambian una decisión: límites de teclado, estado que debe controlar la aplicación o datos que no se guardan. Explícalas donde se necesitan.
- Conserva los nombres exactos de props, variantes, tokens y API. Las explicaciones van en español.

## Antes de editar

- Abre el nodo del componente en Figma ([tabla](components.md)) y compáralo en Themes & QA.
- Revisa `DESIGN.md` y el componente vecino más parecido.
- Identifica si el cambio toca tokens, apariencia, interacción o API.

## Tokens

- Ningún valor visual se escribe a mano: nada de HEX, px de color, radios ni sombras inventadas.
- Usa utilidades con el nombre del Figma (`bg-neutral-background-surface-level-0`, `rounded-medium`, `text-body-small`, `shadow-elevation-down-s`) o `var(--avila-semantic-*)` en CSS.
- Si falta un token, se crea primero en Figma. Luego se actualiza el snapshot y se ejecuta `npm run tokens`. Ver [tokens](tokens.md#sincronizar-desde-figma).
- Las medidas intrínsecas de un componente (alto de 52 px de Button L, tamaño de Avatar) pueden ir como valores arbitrarios si así están en Figma; documéntalas en el componente.

## Componentes

- TypeScript estricto, sin `any` ni casts que oculten estados inválidos.
- Elementos HTML nativos y props basadas en `React.ComponentProps` cuando corresponda.
- Variantes y estados como uniones cerradas que coinciden con las propiedades del Figma (`Size`, `Variant`, `State`).
- Foco, disabled, error, loading y movimiento son parte del comportamiento. Ver [accesibilidad](accessibility.md).
- JSDoc en props públicas y textos de ejemplo neutros.
- Un export público solo cuando la familia existe en Figma y está en [componentes](components.md).

## Stories

Una story explica una decisión o un estado útil y sirve de playground. Usa estados reales y no fuerces `hover` o `pressed` con props descriptivas, salvo en las matrices de comparación con Figma. Revisa la story en los cuatro temas.

## Documentación en Storybook

Mantén el estructura de documentación de [Storybook](storybook.md): Uso, Ejemplos, Anatomía, Accesibilidad, Implementación, Relacionados y Referencia. Incluye un Playground, ejemplos TSX autocontenidos con imports públicos y enlaces internos relativos a `?path=`. Ejecuta `npm run check:docs` para detectar divergencias antes de compilar.

## Validación

```bash
npm run check   # tokens + docs + tipos + pruebas + build + enlaces del índice
```

`check:tokens` falla si el snapshot no coincide con la huella del Figma, si el CSS generado está desactualizado o si `src/` usa nombres antiguos, HEX, variables `--avila-*` inexistentes o utilidades de color que no están en el tema. Si un chequeo falla por el entorno, registra el comando y el mensaje sin darlo por aprobado.

## Revisión final

- ¿La API pública sigue siendo compatible?
- ¿Props, estados y nombres accesibles son correctos?
- ¿Funciona en Avila, Base, Avila Dark y Base Dark?
- ¿La story explica el uso?
- ¿[componentes](components.md) y el [changelog](changelog.md) reflejan la evidencia actual?
