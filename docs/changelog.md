# Changelog

## 2026-10-27 · Sistema de movimiento

- Escala compartida de duraciones, curvas y geometría; se resuelven las referencias de movimiento que estaban sin declarar.
- Entrada y salida de dropdowns, calendario, tooltips y Toast; selección de controles, iconos, indicadores, contadores e imágenes.
- `Toast.open` permite mantener el componente montado para animar el cierre (cambio de API **minor**, opcional y compatible). Las demás APIs conservan su contrato.
- Ejemplo interactivo en Foundations/Motion, documentación por familia, pruebas de cancelación de salidas y guard global de movimiento reducido.
- Extensión local de comportamiento, pendiente de sincronizar con Figma. No cambia los colores ni la geometría del snapshot.

## 2026-10-26 · Consistencia documental en Storybook

- Contrato editorial común para las 32 páginas de componentes: Uso, Ejemplos, Anatomía, Accesibilidad, Implementación, Relacionados y Referencia.
- Catálogo por propósito y guías de tokens, accesibilidad y contribución; primeros pasos y patrón de preferencias actualizados.
- Stories de variantes, estados y composiciones con interacción local; ejemplos de implementación desde la API pública.
- Tablas editoriales semánticas y navegación que conserva los identificadores existentes y admite despliegues en subdirectorios.
- `check:docs` verifica cobertura, secciones, stories referenciadas, tipos de snippets y enlaces. `check` también contrasta los destinos con el índice compilado.
- Límites de integración documentados según el código actual, sin declarar una auditoría de accesibilidad completa. Alcance y evidencia en [Storybook](storybook.md).

## 2026-10-26 · Alineación con el Figma Ávila DS (Community)

Fuente: archivo `RVWrmLTShZ3UuEg2nzmqrg`, que reemplaza al export anterior `vJS4Ozok1qKFmRoBbtlNda`.

### Tokens
- Snapshot DTCG 2025.10 en `src/design-tokens/figma/`: 193 Primitive, 153 Semantic × 4 modos y estilos de texto y efecto. Su huella coincide con la del Figma (346 variables, hash `5825f3e0`).
- `npm run tokens` genera `avila-tokens.css` (variables `--avila-*`) y `tailwind-theme.css` (utilidades con los nombres del Figma).
- Se retiraron `figma-tokens.css`, `export-corrections.css` y `legacy-utility-bridge.css`, con 173 alias heredados.
- Tailwind ya no ofrece paleta, radios, sombras ni tamaños propios: solo existen los del Figma.

### Temas
- Cuatro modos: Avila, Base, Avila Dark y Base Dark, con `data-brand` + `data-appearance` en lugar de `data-theme`. Se pueden anidar.
- La toolbar de Storybook ofrece los cuatro modos.

### Componentes
- Las clases de los 32 componentes usan los roles del Figma. Ver la tabla de migración en [tokens](tokens.md#migración-desde-los-nombres-anteriores).
- **Corregido:** el anillo de foco de Checkbox, Radiobutton, Switch y los botones de los inputs usaba utilidades inexistentes (`shadow-card-active-ring`) y no se dibujaba. Ahora usa `shadow-focus` (Effect/Focus).
- **Corregido:** el thumb del Switch y el punto del Radiobutton usaban `bg-white-white`, que no existe. Ahora usan Neutral/Text/Contrast.
- **Corregido:** las sombras de hover de los campos, de Tooltip, ItemList y BottomNavbar apuntaban a utilidades inexistentes. Ahora usan `elevation/*`.
- Button: Destructive es texto Danger con fondo Subtle/Soft en hover/pressed; Secondary usa Primary/Background/Subtle; Loading conserva los colores de la variante; Disabled aplica fondo neutro solo a Primary y Secondary.
- Campos de formulario: borde Neutral/Border/Default (antes Soft, con contraste insuficiente), y fondo Level 0 también en ReadOnly y Disabled, como en Figma.
- Toast y Dropdown usan Surface/Level 1.
- `Text`: los roles aplican los estilos Headline/Body del Figma; los títulos pasan de Bold a Semibold. Se agrega `weight="semibold"` y `bold` queda como alias.
- Avatar: las iniciales usan Nunito Bold (UI/24-20, 20-20, 16-20).
- Storybook agrupa las stories con las categorías del Figma: Tooltip y Divider pasan a Data Display, y HelpText a Forms.

### Limpieza
- `design-system.css` pasó de 1.692 a 560 líneas: se eliminaron reglas de componentes que no existen en la biblioteca (sidebar, navbar, bottom sheet, drawer, modal, carrusel, stepper, acordeón, gráficos, skeleton…).
- Se eliminaron tres archivos de motion sin uso.

### Documentación
- Se consolidó en `docs/`: [tokens](tokens.md), [componentes](components.md), [arquitectura](architecture.md), [accesibilidad](accessibility.md), [contribución](contributing.md) y este changelog. Se integraron y retiraron `component-mapping.md`, `visual-qa.md`, `migration-status.md` y `baseline-audit.md`.

### Pendiente
1. Revisión visual por componente contra su nodo y Themes & QA. Ver [componentes](components.md).
2. Familias sin implementar: Avatar Group, Image Card, Notification, Upload Input, Scrollbar y Swap.
3. Pasar los componentes **Migrado** a verificación por variante, como Button y los campos.
4. Revisión manual de teclado y lector de pantalla.
5. Aviso de Vite por chunks mayores a 500 kB en el build de Storybook: no bloquea, pero conviene revisarlo si se publica.
