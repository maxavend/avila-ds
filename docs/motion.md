# Movimiento

El movimiento de Ávila conecta una acción con su resultado: conserva el origen de una superficie, hace visible la selección y da continuidad a los cambios. Los componentes incorporan su comportamiento al importar `src/index.css` una vez. La escala se mantiene en código, de forma independiente al snapshot de Figma.

La guía ejecutable está en **Foundations → Motion**. Incluye comparadores de duraciones y curvas, un ejemplo de los componentes reales y criterios de revisión.

## Elegir por intención

| Intención | Decisión |
| --- | --- |
| Abrir contenido relacionado | Conserva el origen del disparador y combina opacidad con una escala pequeña. |
| Cambiar una selección | Mantén estable el control y mueve o dibuja su indicador. |
| Sustituir un icono o imagen | Coordina la salida anterior con la aparición del reemplazo. |
| Mostrar ayuda o confirmar | Usa una entrada breve, conserva la legibilidad y evita mover el foco innecesariamente. |
| Actualizar una cifra | Anima los dígitos que cambian y comunica el valor completo de forma accesible. |
| Indicar una espera | Mantén el indicador mientras la operación siga pendiente y acompáñalo de contexto textual. |

El valor del control y el foco se actualizan al ejecutar la acción. El contenido estático permanece visible desde el primer render. Hover puede resolverse con color; los rebotes se reservan para controles y notificaciones que ya los incorporan.

## Tiempos y curvas

| Token compartido | Valor | Uso |
| --- | --- | --- |
| `--duration-stagger` | 40 ms | Separación entre partes de un mensaje o dígitos. |
| `--duration-micro` | 80 ms | Retardo breve de aparición. |
| `--duration-quick` | 150 ms | Feedback de color y cierre de dropdown. |
| `--duration-fast` | 250 ms | Apertura, iconos, pestañas y calendario. |
| `--duration-medium` | 350 ms | Referencia intermedia para superficies y énfasis. |
| `--duration-slow` | 400 ms | Revelado de imágenes. |
| `--duration-very-slow` | 500 ms | Referencia para contadores y notificaciones. |

`--ease-smooth-out` asienta superficies e indicadores; `--ease-in-out` suaviza intercambios; `--ease-out` acompaña hints; `--ease-linear` mantiene velocidad constante en actividad continua.

La escala es una referencia compartida. Los ajustes específicos describen los tiempos de cada pieza: Toast entra en 350 ms y sale en 250 ms; Tooltip aparece en 150 ms después de 80 ms de retardo y sale en 50 ms. Un retardo de aparición no debe retrasar el comienzo de una salida.

Las duraciones de movimiento no determinan cuánto permanece un aviso ni cuánto tarda una petición: la aplicación controla esos estados.

## Cobertura

| Familia | Comportamiento |
| --- | --- |
| Button, IconButton, ActionIcon, KeyButton | Feedback de color, sombra y presión. |
| ToggleButton, IconToggleButton, PasswordInput | Selección e intercambio de iconos con escala y desenfoque. |
| Dropdown, SelectInput, SearchInput, PhoneNumberInput, DatePicker | Entrada desde el disparador y salida con presencia; chevron cuando corresponde. |
| TextInput, TextArea y demás campos | Feedback de borde y ayuda con despliegue de altura. |
| Checkbox, Radiobutton, Switch | Dibujo del check, punto persistente y desplazamiento del thumb. |
| Calendar | Navegación direccional, cabecera, dígitos y selección. |
| Tabs, BottomNavbar, Breadcrumb | Indicador persistente y feedback de color. |
| Tooltip, Toast, HelpText, Spinner | Aparición, confirmación, ayuda y actividad. |
| Badge, Chip, ItemList | Actualización de dígitos, color, cierre y elevación. |
| Avatar, Image | Revelado de imágenes cargadas; hover discreto de Avatar. |
| Text, IconBox, Divider | Transición de tono y color, con geometría estable. |

Los patrones que componen estos elementos heredan su movimiento.

## Integración y ciclo de vida

Importa `src/index.css`. Para una variación local, ajusta la variable en el contenedor más cercano:

```css
.selector-compacto {
  --dropdown-open-dur: var(--duration-fast);
  --dropdown-close-dur: var(--duration-quick);
}
```

Una superficie en salida conserva sus nodos durante la transición, pero queda inerte y oculta a tecnologías de asistencia. Reabrir cancela la espera anterior. El desmontaje observa las transiciones CSS finitas del navegador, por lo que los cambios de duración no necesitan un temporizador JavaScript paralelo.

Mantén Toast en el árbol para animar su salida:

```tsx
<Toast open={visible} onClose={() => setVisible(false)} />
```

`open` vale `true` por defecto. Una condición externa como `{visible && <Toast />}` retira el componente antes de que pueda dibujar su salida. La aplicación decide dónde conservar o devolver el foco cuando desaparece el elemento que lo tenía.

## Movimiento reducido

`prefers-reduced-motion: reduce` retira transiciones, rebotes y rotaciones. Los estados finales, el contenido y las acciones se conservan. Spinner mantiene un gráfico estático y su contexto textual; las superficies se retiran sin esperar tiempos artificiales.

Al añadir una animación a una composición propia, incluye su regla de movimiento reducido y conserva un resultado comprensible mediante etiquetas, estados y mensajes. No ocultes información necesaria hasta que termine una animación.

## Archivos de implementación

| Archivo | Responsabilidad |
| --- | --- |
| `src/styles/motion/tokens.css` | Escala compartida y ajustes por comportamiento. |
| `src/styles/motion/recipes.css` | Reglas CSS para los comportamientos de movimiento. |
| `src/styles/design-system.css` | Integración con la anatomía y los estados del DS. |
| `src/styles/motion/calendar.css` y `media.css` | Navegación direccional y carga de medios. |
| `src/lib/useDropdownPresence.ts` | Montaje y desmontaje de superficies, incluido Toast. |
| `src/lib/waitForCssMotion.ts` | Espera por movimiento CSS finito y cancelación de ciclos anteriores. |

## Validación

Ejecuta `npm run check` para comprobar tokens, documentación, tipos, pruebas y compilación. Las pruebas de presencia cubren salida finita, cancelación al reabrir, reemplazo de transiciones, ausencia de movimiento y animaciones infinitas.

En el catálogo, comprueba lo siguiente:

1. El estado final coincide con la última acción, incluso al cerrar, reabrir o invertir una selección rápidamente.
2. No quedan capas anteriores, espacios vacíos ni elementos invisibles que acepten interacción.
3. El foco visible y el recorrido de teclado permiten completar la tarea.
4. El movimiento reducido conserva la información y el resultado.
5. Los cuatro temas, el texto largo y los anchos estrechos mantienen la legibilidad.
