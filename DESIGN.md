---
version: beta
name: "Ávila Design System"
description: "Reglas de diseño, componentes y documentación de Ávila DS."
figma: "https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/Avila-Design-System--Community-"
---

# Reglas de diseño: Ávila DS

Estas reglas explican cómo agregar o cambiar componentes, usar los tokens y documentar el resultado. En [`docs/`](docs/README.md) están los pasos y las comprobaciones de cada área.

## Fuentes de verdad

| Qué | Dónde manda |
| --- | --- |
| Valores, roles y temas | Figma → snapshot `src/design-tokens/figma/*.tokens.json`. El CSS se genera; no se edita. |
| Anatomía, variantes y estados | El nodo de cada familia en Figma y la página Themes & QA. |
| Comportamiento, semántica y teclado | El código: HTML nativo, ARIA y las reglas de [accesibilidad](docs/accessibility.md). |
| API pública | `src/components/index.ts`. |

Si Figma no define una decisión, elige la regla más simple, márcala en el código o la story como inferencia y no la presentes como verificada.

## Tokens

- Dos niveles: **Primitive** guarda valores y **Semantic** expresa función y cambia con el tema. No existe una colección por componente.
- Los componentes usan solo Semantic (más los estilos de texto y efecto). Los primitivos solo alimentan a Semantic.
- Se elige por intención: Primary es la marca, Info es informativo, Text sirve para texto e iconos, y Background y Border según su función.
- Escalas comunes: 14 espaciados (0–128 px), 7 radios, estilos de texto Poppins y elevaciones. La geometría intrínseca (alto de un botón, tamaño de un avatar) pertenece al componente.
- Una variable nueva se crea primero en Figma y solo si representa una decisión compartida con usos reales.

Ver [docs/tokens.md](docs/tokens.md).

## Movimiento

La escala de movimiento de Ávila se mantiene en `src/styles/motion/`. Es una decisión de implementación pendiente de sincronizar con Figma; no modifica el snapshot verificado. Las recetas se integran con los estados nativos, conservan las salidas hasta su finalización y respetan `prefers-reduced-motion`. Ver [docs/motion.md](docs/motion.md).

## Temas

Cuatro modos de Semantic: Avila, Base, Avila Dark y Base Dark. Cada frontera de tema declara `data-brand` y `data-appearance`, y sus descendientes heredan el modo. Los componentes usan la misma API en los cuatro temas.

## Reglas para los componentes

- Una familia del Figma equivale a un componente público. Los nombres del código pueden diferir (Switch ↔ Toggle), pero las propiedades (`Size`, `Variant`, `State`) siguen las del Figma.
- Elementos HTML nativos, tipos estrictos y comportamiento de teclado.
- Variantes y estados como uniones cerradas. Las props que solo describen apariencia (`state="Hover"`) existen para comparar con Figma, no para simular interacción.
- `disabled` y `loading` bloquean la acción y lo comunican de forma accesible. Loading conserva el ancho y los colores de la variante.
- Focus Visible usa Effect/Focus y es independiente de Hover y Pressed.
- Las superficies elevadas (Toast, Dropdown, Calendar, Notification, Image Card) usan Surface/Level 1.
- JSDoc y Autodocs documentan propósito, uso, límites y props.

La geometría de un componente es **provisional** hasta registrar su revisión visual en [docs/components.md](docs/components.md). No uses “réplica fiel” ni “aprobado” sin esa evidencia.

## Storybook

Storybook es el catálogo ejecutable. Las stories se agrupan con las categorías del Figma. Cada componente tiene una story de uso con controles tipados; agrega stories de variantes o estados cuando ayuden a comparar con Figma. Foundations se genera desde el snapshot de tokens. Usa contenido ficticio y neutro.

## Cambios y validación

Al modificar un componente, actualiza en el mismo cambio su story, su documentación y sus pruebas. Antes de cerrar:

```bash
npm run check
```

Clasifica el impacto de cualquier cambio de API como patch, minor o major. La distribución npm no está en el alcance actual.

## Referencia de trabajo

La estructura de documentación y las prácticas de catálogo se inspiran en [Claro DS](https://github.com/maxavend/claro-ds), adaptadas a una biblioteca personal pequeña. Ávila no importa paquetes, temas, nombres ni assets de Claro DS.
