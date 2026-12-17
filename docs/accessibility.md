# Accesibilidad

La accesibilidad es parte del contrato de cada componente. El panel Accessibility de Storybook detecta algunos problemas, pero no reemplaza la revisión con teclado y lector de pantalla.

## Reglas que vienen del Figma

- **Focus Visible** representa el foco de teclado y es independiente de Hover y Pressed. En código se dibuja con el color `Color/Effect/Focus` (`shadow-focus` o `ring-effect-focus`) solo en `:focus-visible`.
- **Área mínima de 24 × 24 px** para controles pequeños. En Figma, Checkbox y Radiobutton ocupan 24 px y las acciones dentro de inputs (mostrar contraseña, limpiar búsqueda) amplían la zona de clic sin agrandar el icono. En código todavía falta verificarlo componente por componente.
- **Loading** conserva el ancho y el color del botón, bloquea la interacción y expone `aria-busy`.
- **Contraste:** el Figma comprobó más de 3.000 combinaciones de texto en los cuatro modos. Usa los pares previstos (Text sobre su Background de la misma familia, Neutral/Text/Contrast sobre fondos Default) y no mezcles roles de familias distintas.
- Los bordes de campo usan Neutral/Border/Default (Neutral 600 en claro), que cumple el contraste no textual de 3:1. Border/Soft y Border/Subtle son decorativos.

## Checklist por componente interactivo

- Elemento nativo adecuado (`button`, `a`, `input`, `select`, `textarea`, `nav`…).
- Nombre accesible visible o programático; el placeholder o el icono no bastan.
- Etiqueta, instrucciones y error asociados con `aria-describedby`; el error con `aria-invalid`.
- `disabled` nativo, no solo color u opacidad.
- Todo se puede operar con teclado, en un orden lógico y con foco visible.
- Iconos decorativos con `aria-hidden`; los botones que solo tienen icono llevan nombre.
- La carga y los cambios de estado se comunican y no permiten acciones duplicadas.
- El movimiento respeta `prefers-reduced-motion`.
- El contenido admite zoom, texto largo, traducción y anchos estrechos.

## Contraste

Referencia: WCAG 2.2 AA. 4.5:1 para texto normal, 3:1 para texto grande y 3:1 para información visual de controles y estados ([texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)). Revisa los cuatro modos, incluidos disabled, hover, error y focus.

## Select Input

Select Input usa las primitivas Select y Combobox de Base UI para selección directa y búsqueda, respectivamente. La etiqueta, ayuda y error se asocian al control; `required` activa la validación y `name` envía el ID seleccionado. Tab continúa al siguiente campo; las flechas recorren opciones, Enter confirma y Escape cancela la elección pendiente. `ReadOnly` bloquea la edición en ambos modos. Las pruebas DOM cubren estos recorridos, opciones deshabilitadas, filtros y etiquetas duplicadas; la revisión con lector de pantalla continúa siendo parte del flujo de integración.

## Flujo de revisión

1. Abre la story con el panel Accessibility.
2. Resuelve los errores automáticos o justifica las excepciones.
3. Recorre con Tab, Shift+Tab, Enter, Space y flechas cuando el patrón lo requiera.
4. Inspecciona nombre, descripción, error y estado en el árbol de accesibilidad.
5. Repite en los cuatro temas, con texto largo y movimiento reducido.
6. Registra el resultado en [componentes](components.md). Pasar axe no equivale a auditado.
