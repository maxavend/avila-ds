# Documentación de Storybook

## Shader de Welcome

El hero usa un shader WebGL de degradados suaves y olas que ocupan toda su superficie, también por debajo del texto. El perfil oficial de Ávila (`avila-logo-profile.png`) define el contorno de cada ola, orientado 60° por encima de las 3; se conserva esa orientación en el SVG alternativo. Un campo periódico continuo genera una nueva ola cada 4,5 segundos y las desplaza hacia fuera sin reinicios visibles. Cada ola pierde intensidad de color al alejarse del origen, cuyo resplandor evita que el centro quede blanco entre olas. La composición combina manchas amplias de color, un resplandor verde permanente en el origen de las olas y luz lenta, con menor intensidad a la izquierda y un fundido inferior amplio y ligeramente curvo hacia la siguiente sección. Esta dirección artística es una decisión local para la portada. Los colores provienen de los tokens semánticos del tema activo y pierden intensidad en pantallas estrechas.

`HeroShader` limita el dibujo a 30 fps y 1920 × 1080 píxeles, se pausa fuera de pantalla o en pestañas ocultas y presenta una imagen estática con `prefers-reduced-motion`. El SVG existente sirve de alternativa cuando WebGL no está disponible o pierde el contexto; al recuperarlo se reconstruye el shader. Las pruebas cubren estas condiciones y la liberación de recursos. Impacto patch, sin cambios en la API pública.

## Ajustes de dark y controles nativos

Los fondos Default y de feedback de Avila Dark y Base Dark usan la adaptación pastel documentada en `docs/tokens.md`. Login mantiene blanco el texto del panel de marca sobre una superficie profunda. La tarjeta «Personas a cargo» del Dashboard separa cada fila con 12 px de padding vertical y sus avatares se muestran sin borde.

Las tablas de API/Props mantienen el componente y el estilo propios de Storybook. El bloque nativo Controls se muestra dentro del tema estándar claro u oscuro de Storybook, aislado de la tipografía, los colores, los radios y los campos personalizados del tema de Ávila. Las reglas editoriales de tablas se aplican a DocTable y Foundations. Los selectores conservan el `<select>` nativo de Storybook y su menú del navegador/SO. Solo el selector simple usa `appearance: auto` y oculta la flecha decorativa de Storybook para mostrar la del sistema; el resto de la tabla mantiene sus estilos estándar. El Playground de Chip declara sus valores iniciales para que los controles muestren Solid, Neutral y L en lugar de opciones vacías.

El menú de temas de la barra superior usa un radio exterior de 24 px, inset de 8 px y radio interior de 16 px para que el fondo seleccionado siga la curva del contenedor. Este ajuste se limita al selector de temas; los selectores de props conservan su apariencia nativa.

## Revisión consolidada de pedidos — 27 de octubre de 2026

Esta revisión contrasta los pedidos de la conversación con el código actual. «Implementado» indica que la pieza existe y forma parte de Storybook; no equivale a una aprobación visual de todas sus variantes.

Select Input utiliza Select y Combobox de Base UI, con selección por ID, apertura opcionalmente controlada, etiqueta y ayuda asociadas, validación y envío nativo de formularios. Sus 21 pruebas DOM cubren teclado, foco, búsqueda, opciones deshabilitadas y estados de consulta. Los selectores breves de tema y peso tipográfico usan selección directa. La demo de Icon Toggle Button se integra en Ejemplos con tres tarjetas simétricas y estados independientes; el encabezado queda libre de ejemplos duplicados. Los textos verdes se limitan al hero y a los acentos de marca; el contenido de lectura y las notas usan la escala Neutral.

| Pedido vigente | Estado y evidencia |
| --- | --- |
| Arquitectura estándar y entradas Get started | Implementado: `preview.ts` ordena cinco secciones y reúne Welcome, Overview, Principles y las guías por disciplina bajo Get started; `manager.ts` presenta los grupos raíz en MAYÚSCULAS y redirige las URLs antiguas. Páginas y componentes conservan sus nombres de lectura. |
| Documentación consistente en todo el DS | Implementado: los 32 componentes públicos tienen MDX, cuatro pestañas, ejemplos, anatomía, accesibilidad, implementación, API y referencias. `check:docs` verifica su cobertura y estructura. |
| Inglés técnico y nombres separados | Implementado: `componentLabels.ts` comparte el formato de menú y cabeceras; conserva nombres de API e identificadores. |
| Logo oficial y Poppins | Implementado: símbolo y wordmark en `public/`, fuentes locales en gestor y preview. Las iniciales de Avatar conservan su token específico Nunito. |
| Portada simplificada | Implementado: «Explora Avila Design», sin punto final, sin showcase ni topline; introducciones Light de 16 px y fondo aclarado. Rótulo «Design System» y relieve claro animado solo al fondo derecho del hero, desvanecido hacia el texto y la sección siguiente, con movimiento reducido. |
| Catálogo como galería | Implementado: `ComponentCatalog` reúne los 32 componentes con búsqueda, categorías y 32 ilustraciones vectoriales de escenas de interfaz, con una escala y composición compartidas, sin formas decorativas de fondo ni bordes exteriores en los paneles ilustrados. Los campos tienen más aire y Select Input muestra un menú completo alineado. Las ilustraciones heredan los cuatro temas; no incluye el emblema decorativo del encabezado. El catálogo usa el hero estándar compartido. Image presenta un relieve de marca SVG inline de bordes redondeados, sin imagen SVG externa anidada; Key Button ya no incluye el eslogan decorativo. |
| Pestañas sin reposicionamiento | Implementado: `DocTabs` usa controles de pestaña, foco con `preventScroll` y paneles con altura mínima de un viewport. Falta confirmar el comportamiento visual en los distintos anchos. |
| Ancho de documentación y texto | Implementado: wrapper general de 1440 px y texto que ocupa el ancho disponible, incluido Principles. |
| Foundations independientes | Implementado: Colors, Typography, Spacing, Radius, Elevation y Motion; datos resueltos desde los tokens efectivos. |
| Colores y referencia semántica | Implementado: todas las paletas primitivas juntas, White primero, transparencias White/Black separadas, Valle 25 y Slate locales. Base y Base Dark usan Slate para sus roles neutros. Referencia semántica por familia/tema, controles del DS, bandas de igual altura y copia sin inspector visible. |
| Subtle más claro que Soft | Implementado globalmente para el token señalado `Primary/Text/Subtle`: Valle 500 y Blue 500 en claro para texto grande/decorativo; Border Soft 400 y Subtle 200. Conserva los modos oscuros. Capa local de aliases comprobada en los cuatro modos; sincronización con Figma pendiente. |
| Estilo de tablas de los slides | Implementado en tablas editoriales, Spacing, Typography, equivalencias de tokens y API: superficie continua, separadores horizontales y jerarquía tipográfica. Se conserva el contenido propio de cada tabla. El marco editorial y el gestor consumen la paleta existente. |
| Controles y código | Implementado: Text Input y Select Input M alineados en Typography; Search Input y Select Input propios en Colors; texto de muestra truncado; código oscuro y comandos monospace; enlaces editoriales Medium. Dropdown usa elevation/down/m, inset uniforme de 8 px y opciones con radio Base de 16 px dentro del radio exterior Large de 24 px. |
| Librería para diseño | Implementado: For designers enlaza la publicación Community indicada por el usuario y ofrece el visor oficial compartido por el usuario (`3IuxjCM3ArdXR09yEU3qul`, página `0-1`). Embed Kit 2.0 con navegación de páginas, zoom, fullscreen, carga diferida y tema sincronizado. El visor conserva la carga nativa de Figma, sin skeleton ni capas superpuestas. El visor usa el código embed proporcionado por el propietario y conserva enlaces externos. |
| Laboratorio de Motion | Implementado: siete interacciones seleccionables, un ejemplo visible a la vez, componentes reales, instrucciones y explicación del movimiento. Pestañas conectadas a su contenido, estados conservados al cambiar de ejemplo y preferencia de movimiento reducido. Image alterna dos composiciones de relieve de marca con efecto shader en SVG, compartidas con la miniatura Image del catálogo; conserva el ciclo real de carga y revelado. |
| Muestras visuales de los slides | Implementado: recorrido visual de un token hasta Button, anatomía interactiva de Password Input, escala de espacio con trama y muestras de Radius/Elevation reorganizadas. |
| Spinner, Switch y Avatar | Corregido en código: duración de Spinner y resolución circular de Radius/Full; se conservan sus estados y nombres accesibles. |
| Patterns y contraste | Implementado: Login, Home, App Shell y Dashboard con superficies semánticas; se retiró el pattern independiente de preferencias. `check:patterns` comprueba diez recetas de contraste en cuatro modos. |
| Fondos de marca | Implementado: relieve SVG/CSS basado en el logo, a tamaño completo con texto superpuesto; Login animado y más oscuro, Home/Dashboard estáticos. Sin botón Pause y con movimiento reducido. No es un shader WebGL. |
| App Shell y sidebar | Implementado: superficie neutra, navegación agrupada, adaptación de las transiciones de ClaroDS, divisores al contraer, marca con título/subtítulo próximos y perfil Samus Aran. Se eliminó el bloque del equipo por el último pedido. La superficie del sidebar ocupa el alto completo del shell, con un frame interior sticky para navegación y cuenta. La equivalencia visual exacta con ClaroDS no está certificada. |
| Navbar y preferencias | Implementado: toolbar de 64 px, búsqueda amplia con fondo Canvas, buscador/campana M, notificaciones en Popover y Dropdown. Preferencias usa el ancho disponible hasta 960 px y se centra. Bordes de campos Soft y acciones de formulario a la derecha. |
| Bento de Home y Dashboard | Implementado: rejillas por ancho del contenedor, métricas regulares, proyectos compactos y separaciones compartidas. Los filtros de Dashboard comparten línea de etiqueta, gap y altura efectiva. La actividad usa Divider entre entradas y los iconos de proyectos consumen Primary/Background/Default. |
| Modal y responsables | Implementado: cada «Ver proyecto» del Dashboard abre Dialog con detalle y revisión local. La tarjeta de marca muestra prioridades del equipo; Divider separa responsables. |

Las decisiones posteriores sustituyen las anteriores: los controles del DS reemplazan la petición inicial de selects nativos; size M reemplaza L en la toolbar; eliminar el bloque del equipo reemplaza su animación de aparición; las tablas abiertas de los slides reemplazan las franjas alternadas.

Queda pendiente la revisión visual e interactiva completa en navegador: anchos estrechos, cuatro temas, alineación real, scroll de pestañas, foco de modales y comparación con ClaroDS/Figma. La conexión de automatización del navegador no estuvo disponible durante la última integración. Las validaciones locales y la compilación no certifican estos puntos.

## Objetivo y equipo

Dejar la documentación de los 32 componentes públicos consistente y consumible: explicar la elección, mostrar estados reales, proporcionar código válido y declarar las responsabilidades de integración.

El trabajo se dividió en tres frentes de componentes y una coordinación de integración:

| Frente | Responsabilidad |
| --- | --- |
| Acciones y feedback | Actions y Feedback, incluidos HelpText y Tooltip según su categoría de Figma. |
| Formularios | Campos, selección, calendario y superficies desplegables. |
| Datos y navegación | Data Display, Navigation y Divider. |
| Integración | Jerarquía, guías, catálogo, estructura de documentación y controles de calidad. |

## Arquitectura de información

```text
Get started
  Welcome
  Overview
  Principles
  For designers
  For developers
  For content designers
Foundations
  Overview
  Colors
  Typography
  Spacing
  Radius
  Elevation
  Motion
  Design tokens / Theme comparison
Components
  Overview
  Actions
  Data Display
  Feedback
  Forms
  Navigation
Patterns
  Overview
  Login
  Home
  App Shell
  Dashboard
Resources
  Accessibility
  Contributing
```

Los títulos de las stories de componentes conservan los grupos de Figma y los nombres de API para mantener sus identificadores y enlaces. El menú y las cabeceras separan las palabras con la función compartida `formatComponentName`: IconToggleButton se presenta como Icon Toggle Button. Los identificadores y ejemplos de código conservan el nombre original. `src/docs/componentLabels.ts` normaliza las categorías técnicas en inglés. Las explicaciones y los ejemplos de producto permanecen en español; los términos técnicos estándar (Playground, API, props, tokens, variants, Loading y Disabled) se conservan en inglés.

Las ubicaciones de archivo no determinan la categoría del menú: HelpText pertenece a Forms; Tooltip y Divider pertenecen a Data Display. La navegación usa el `title` de las stories como fuente.

## Cómo escribir la documentación

Cada componente tiene una página MDX asociada con `Meta of`, un encabezado `DocHeader` y estas secciones, en este orden:

1. **Uso:** cuándo elegirlo, recomendaciones de contenido y alternativas.
2. **Ejemplos:** Playground y estados o variantes relevantes mediante Canvas.
3. **Anatomía:** partes visibles, opcionales e interactivas.
4. **Accesibilidad:** comportamiento existente, responsabilidades de integración y límites.
5. **Implementación:** ejemplo TSX autocontenido. **API & Props** permanece junto al Playground de Overview para probar el componente sin cambiar de pestaña.
6. **Relacionados:** enlaces con un criterio de elección.
7. **Referencia:** nodo Figma de la familia.

Usa español para las explicaciones y conserva los valores literales de API. No declares paridad con Figma, persistencia de datos o conformidad de accesibilidad sin evidencia. Los snippets usan imports desde `./src/components`, relativos a la raíz del repositorio; carga `src/index.css` una vez desde la entrada de la aplicación. La distribución npm sigue siendo privada.

Las guías y patrones adaptan sus secciones al propósito, pero mantienen encabezado común y enlaces para continuar. Usa `DocTable` para las tablas: esta configuración de MDX no interpreta tablas GFM y podría mostrarlas como texto sin formato. No se añadió una dependencia para esta necesidad editorial.

La presentación editorial se centraliza en `.storybook/editorial.css`: contenedor general de hasta 1440 px incluido el índice, cabecera tonal, títulos de peso regular y párrafos que ocupan el ancho de contenido disponible y superficies redondeadas. La composición toma como referencia la documentación de Material Design y conserva la identidad verde de Ávila. El símbolo oficial proporcionado para Ávila vive en `public/avila-symbol.svg` y se integra en `public/avila-wordmark.svg`; los iconos editoriales usan Lucide. Los 32 componentes usan cuatro pestañas con `DocTabs`: Overview (Uso, Ejemplos y Anatomía), Accessibility (Accesibilidad), Implementation (Implementación) y Resources (Relacionados y Referencia). Overview reúne una única vista del Playground con sus controles API & Props. Implementation conserva las instrucciones y el ejemplo TSX; la vista previa duplicada se retira para evitar controles ocultos e identificadores repetidos. Las pestañas admiten flechas, Inicio y Fin, conservan el estado de los ejemplos y revelan el panel correspondiente a un ancla al abrir la página. El índice lateral se oculta en estas páginas para evitar destinos en paneles ocultos. Las guías mantienen su índice.

Los estilos de texto solo alcanzan los bloques editoriales directos; las stories mantienen la tipografía del componente. El hero usa los roles Primary/Text/Strong y Default sobre Primary/Background/Subtle. Los títulos de sección, párrafos, notas y tablas usan Neutral; enlaces, estados activos y foco conservan sus roles de marca. El selector global cambia manager, sidebar, toolbar, Docs y Canvas entre Avila, Base y sus modos oscuros, incluidos el wordmark y las ilustraciones. Manager y Docs escuchan los cambios de globals, recuperan el tema desde la URL o la preferencia guardada y actualizan los atributos del documento. Los ejemplos de Foundations heredan el tema hasta que se elige una comparación local explícita; la galería de cuatro temas conserva sus cuatro muestras. El código de cada Canvas comienza plegado; los snippets de Implementación permanecen visibles y Source conserva su presentación oscura por defecto.

Los enlaces Markdown internos usan `?path=/docs/<id>` o `?path=/story/<id>`; Storybook gestiona su navegación. Los enlaces JSX nativos usan `href="./?path=..." target="_top"` para salir del iframe y conservar la ruta de despliegue. Evita `/?path=...`, que apunta a la raíz del dominio.

## Comprobaciones automáticas

```bash
npm run check:docs
npm run check
```

`scripts/check-docs.mjs` verifica:

- Cobertura MDX de todos los exports públicos de componentes.
- Encabezado, orden de secciones, Playground, controles y referencia Figma.
- Existencia de los exports usados por Canvas y Controls.
- Tipos de los ejemplos TSX, incluidos sus imports y props, con el TypeScript del proyecto.
- Destinos de enlaces internos usando los identificadores generados por Storybook.
- Ausencia de tablas Markdown que no se renderizarían en MDX.

`npm run check` ejecuta además tokens, tipos del proyecto, pruebas y compilación. Al finalizar contrasta enlaces y páginas asociadas contra `storybook-static/index.json`. No requiere conexión con Figma ni añade dependencias.

Estas comprobaciones no revisan contenido remoto ni sustituyen la navegación real, la revisión visual o una auditoría con tecnologías de asistencia.

## Evidencia y límites

La entrega contiene 53 páginas MDX: 32 de componentes, dieciséis guías independientes (incluidos los Overview, las guías por disciplina y seis fundamentos), la guía de tokens asociada a su comparación de temas y cuatro patrones de producto. Los 39 ejemplos TSX de implementación se comprueban automáticamente.

Se revisaron en ejecución la presentación del catálogo, sus tablas semánticas, la navegación hacia componentes y el ciclo de carga de Spinner. Se verifican además tokens, tipos, las pruebas del proyecto y compilación de Storybook. El build mantiene un aviso de chunks grandes que ya existía antes de esta mejora.

La sección de accesibilidad de cada componente y la guía **Resources / Accessibility** describen límites actuales de PhoneNumberInput, DatePicker, SelectInput, Dropdown, BottomNavbar, Tooltip y otras integraciones. La documentación y las demostraciones describen los contratos actuales; se corrigió además la animación CSS de Spinner. La revisión visual completa frente a Figma sigue registrada en [componentes](components.md).

## Catálogo visual

El catálogo usa tarjetas agrupadas por categoría, con nombres separados, miniaturas SVG esquemáticas y enlaces a las páginas de cada componente. `src/docs/catalogData.ts` reúne los 32 componentes públicos; `ComponentCatalog` permite buscar por nombre de API, nombre separado, categoría o descripción y filtrar por grupo. Las miniaturas de `CatalogPreview` son ilustraciones de reconocimiento; las stories siguen siendo la fuente para probar el comportamiento real. La búsqueda ignora espacios, mayúsculas y acentos. Los filtros tienen estado accesible y se informa el recuento de resultados. El verificador comprueba la cobertura del catálogo y sus enlaces.

La UI del gestor y Docs cargan Poppins localmente desde `public/fonts/poppins.css` (300, 400, 500 y 600), con la licencia SIL OFL incluida. El wordmark sigue el nodo Figma `21971:4607`: «avila design system» en dos líneas e incorpora Poppins Regular dentro del SVG para evitar que una imagen externa use una fuente de respaldo. Los bloques de código conservan su tipografía monoespaciada.

## Extensión del patrón editorial a todo el DS

Los 32 componentes públicos comparten la arquitectura editorial de Toggle Button. La revisión por familias amplía criterios de elección, variantes y tamaños reales, estados controlados, recomendaciones de contenido, teclado y responsabilidades de integración. Las guías de primeros pasos, Foundations y accesibilidad explican los flujos transversales; App Shell incluye una composición de preferencias con confirmación local.

Se añadieron 41 stories para comparar variantes, recorrer tamaños y probar selección, validación y resultados de operaciones. La revisión también conserva el foco en las demostraciones que retiran controles, y separa el estado de foco y puntero en el ejemplo de Tooltip. Las etiquetas técnicas de stories se muestran en inglés a partir de sus exports.

Spinner utiliza una duración CSS de respaldo de 800 ms: antes, una variable ausente invalidaba la animación. Respeta movimiento reducido y mantiene el significado de carga mediante su nombre o contexto. La story Loading Cycle muestra el montaje y retirada del indicador durante una operación local con un temporizador que se limpia al abandonar el ejemplo.

El verificador ahora comprueba también la etiqueta de cada pestaña, las secciones que contiene y la presencia de una única vista previa junto a API & Props en Overview. Estas verificaciones complementan tipos, tokens, pruebas y compilación; la auditoría de accesibilidad y la paridad completa con Figma conservan el alcance registrado en cada componente.

## Patterns de producto

La sección Patterns incorpora Overview, Login, Home, App Shell y Dashboard. Overview registra los componentes reutilizados, el trabajo de integración del consumidor y otras combinaciones posibles. Cada nuevo patrón tiene MDX asociado, cuatro pestañas y stories de sus estados relevantes. Las composiciones viven en `src/patterns/` y consumen la API pública; no se añadieron nuevos exports al catálogo de componentes.

Los ejemplos usan estado y datos locales. Login expone callbacks de acceso y recuperación; Home permite buscar, crear y marcar favoritos; Dashboard deriva sus métricas de los filtros y la colección; App Shell conecta Home, Dashboard y preferencias. Las superficies, la navegación lateral y la tabla se componen con HTML semántico y tokens; las piezas de autenticación, router y servicios pertenecen a la aplicación que integra el patrón.

Se corrigió también el alias circular de Radius/Full en el generador. La referencia semántica apunta al Primitive homónimo en los cuatro modos, lo que restaura los círculos de Avatar, las pistas/thumbs de Switch y otras formas Full. El checker valida referencias desconocidas y ciclos directos e indirectos sobre el grafo CSS efectivo de cada modo.

## Color y capitalización de la UI

Los textos de interfaz usan sentence case o title case, sin transformaciones a mayúsculas en kickers, etiquetas o navegación. Los identificadores técnicos, siglas e iniciales conservan su significado. El panel de contexto de Login usa Primary/Background/Strong con Neutral/Text/Contrast para distinguirse de la superficie del formulario; los mensajes y textos de apoyo mantienen esa misma pareja de contraste. Las preferencias se muestran dentro de App Shell y ya no se publican como patrón independiente.

## Arquitectura de navegación y contraste compartido

La navegación distingue propósito, adopción, decisiones visuales, piezas reutilizables, composiciones y recursos. Get started orienta por disciplina; los Overview de Foundations, Components y Patterns dan una entrada propia a cada colección. Accessibility y Contributing se reúnen en Resources. El logotipo abre Get started / Welcome. Las URLs antiguas de las guías se redirigen desde el gestor a sus destinos actuales, conservando los identificadores de componentes y patrones.

Home, App Shell y Dashboard comparten con Login las recetas `pattern-feature`, `pattern-surface` y `pattern-accent-icon`. Los bloques de contexto usan Primary/Background/Strong con Neutral/Text/Contrast; la lectura usa Surface/Level 0 con Neutral/Text/Default. La selección lateral restablece su propia superficie y color de texto. Las recetas son comunes, sin editar los tokens del snapshot.

`npm run check:patterns` vincula esas recetas al CSS efectivo y calcula sus pares de contraste en los cuatro modos. El mínimo actual de estas recetas es 5.17:1 (iconos de indicadores con Primary Default). Esta comprobación cubre las recetas principales; no sustituye la revisión de componentes anidados, estados ni el flujo completo. Se integra en `npm run check` junto con tokens, documentación, tipos, pruebas y compilación.

## Referencias de Foundations

Colors, Typography, Spacing, Radius, Elevation y Motion tienen páginas independientes. `src/docs/foundations/tokenData.ts` lee los cuatro modos y resuelve los alias con la misma precedencia de colecciones que el generador; las muestras no duplican las escalas. Colors permite copiar HEX o variables CSS, buscar por nombre/alias/valor y comparar roles en los cuatro modos. Los roles se presentan por familia, en bandas de igual altura total, con copia directa sin abrir un detalle. Search Input y Select Input controlan los filtros; Primary es la familia inicial. Todas las paletas primitivas se muestran juntas; la referencia semántica conserva selección de familia y tema con controles propios del DS. White abre Neutral y las transparencias White y Black se separan. Valle 25 es una extensión local documentada, independiente de la huella de Figma. Typography permite editar el texto y elegir los pesos publicados con Select Input; el texto editable usa Text Input y ambos controles M comparten una rejilla alineada; las muestras largas se truncan con puntos suspensivos. Los selectores de Colors también consumen Select Input; las dimensiones, sombras y blur muestran los valores del snapshot. Motion documenta el comportamiento implementado sin presentarlo como una colección de tokens de Figma. Motion Playground y Theme comparison se mantienen como ejemplos de MDX y llevan `!dev` para omitir las entradas duplicadas del sidebar. Design tokens conserva la integración, la comparación de temas y su URL anterior de galería.

La escala de Spacing utiliza una tabla con encabezados de fila, columnas estables y muestras de tamaño real. Radius alinea las siete formas en un tablero y Full compara círculo y cápsula. Elevation separa Down y Up en filas S/M/L con parámetros de offset, blur y spread. El sidebar usa fondo blanco.


## App Shell y presentación editorial

App Shell adapta la organización del Sidebar de ClaroDS con componentes y tokens propios de Avila: ancho expandido de 280 px, compacto de 80 px, header fijo con control de expansión, navegación central con scroll y perfil al pie. La superficie lateral es neutra; el estado activo usa Primary/Background/Subtle y Primary/Text/Default del tema. Hasta 900 px se abre un diálogo modal nativo con cierre por Escape, contención de foco y retorno al disparador. El buscador conserva su ancho y pasa a una segunda fila en móvil. Buscador y campana comparten size M en la toolbar compacta de 64 px.

La proximidad se expresa mediante los tokens de espaciado: 4–8 px dentro de controles, 12–16 px dentro de grupos, 24 px entre grupos y 32 px entre secciones. Home y Dashboard responden al ancho de su contenedor para conservar la composición dentro del shell. Home usa accesos con etiquetas completas y actividad con varias líneas.

Las tablas editoriales, la escala de Spacing y las tablas de API comparten una superficie continua, encabezados secundarios, separadores finos y espaciados uniformes. DocTable permite declarar columnas de código con `codeColumns`; los comandos y tokens usan monospace. Los bloques Source y el código Markdown usan el tema oscuro por defecto; el código inline mantiene su tratamiento de texto.

Los campos Text Input, Password Input, Text Area, Select Input, Date Picker y Phone Number Input usan Neutral/Border/Soft en reposo y hover. La búsqueda ya usa un tratamiento sutil; los colores de foco, validación y deshabilitado conservan sus roles propios. El snapshot de tokens de Figma permanece intacto.


## Ejemplos interactivos a partir de los slides

La documentación incorpora tres tratamientos de la presentación de Avila: un recorrido de paleta a rol y Button en Design tokens, ejemplos contextuales de mensajes y superficies en Colors, un inspector de las cuatro partes de Password Input y tramas de medición en Spacing y Radius. El recorrido resuelve el alias Primary real en los cuatro modos y permite copiar la variable CSS. Las intenciones se exploran de una en una; los neutros se explican dentro de una biblioteca con campos reales. La anatomía usa el componente real y lee cotas, padding, radio y tipografía desde el DOM. Las barras de espaciado conservan escala 1:1; los números de los slides no se usan como fuente de datos.

Dashboard utiliza Primary Default en sus indicadores, una cabecera de tabla Neutral Soft y una tarjeta de prioridades con un relieve estático del símbolo de Avila. Login comparte ese relieve con movimiento lento de 18 segundos. Los textos se leen superpuestos al fondo con un velo oscuro y el movimiento se retira bajo la preferencia de accesibilidad del sistema.

El buscador usa Canvas para distinguirse de Surface/0 en dark, sin alterar los valores generados de Figma. La toolbar de App Shell mide 64 px y conserva ambos controles en size M. La navegación comienza directamente bajo la marca y el control de contraer; se retira el bloque de configuración del equipo. El perfil, el saludo y las preferencias usan a Samus Aran como identidad de demostración. Los enlaces editoriales usan Medium; los grupos principales de navegación usan Title Case y la portada dice «Explora Avila Design».


## Refinamiento de tablas y fondos de marca

Las tablas editoriales adoptan el estilo abierto de los slides: una superficie continua, encabezados secundarios, nombres Medium y separadores horizontales finos. Los textos de lectura, fondos y separadores conservan la paleta Neutral del DS; los enlaces y el foco mantienen su uso de marca. No se incorporan los tonos azulados de los slides. Se retiran las franjas alternadas, las cabeceras rellenas y el marco exterior. Typography separa nombre, medidas y muestra en tres columnas conservando el texto editable, los pesos y el truncado. Primitive palettes muestra todas las familias juntas.

Login y la tarjeta de prioridades usan el relieve de Avila como fondo de toda la tarjeta. La variante deep usa Primary Default y Strong y un velo oscuro para mantener contraste en los textos superpuestos. Login conserva la preferencia de movimiento reducido; Dashboard presenta la misma composición estática. La tabla del dashboard se distingue por el color de su encabezado, sin añadir strokes al contenedor.


La vista rápida de Home comparte el fondo de marca de la tarjeta de prioridades y ambos conservan texto superpuesto. Las etiquetas del filtro de Dashboard usan línea de 20 px, separación de 4 px y controles M de la misma altura efectiva. El fondo de Login ocupa toda la tarjeta y ya no incluye un control de pausa; la preferencia de movimiento reducido mantiene la versión estática.

Home y Dashboard organizan sus tarjetas en un bento con separaciones y padding de 24 px, adaptado al ancho del contenedor. Home presenta proyectos en filas compactas; Dashboard combina tabla, prioridades derivadas y responsables separados por Divider. Cada «Ver proyecto» del Dashboard abre un Dialog modal de Base UI con detalle y revisión local, cierre por Escape y retorno de foco al disparador.

Se retira la matriz Semantic Roles de Colors y Design tokens por falta de claridad. Colors sustituye las tarjetas funcionales y la lista de neutros por ejemplos de mensajes y superficies con componentes del DS. Design tokens muestra paleta → rol → Button, con un único tema seleccionable y copia de variable. La comparación de los cuatro temas conserva sus superficies y retira sus bordes. Se amplían las separaciones de títulos, supporting text y muestras.

Base y Base Dark pasan sus aliases Neutral numéricos a la paleta Slate, añadida como extensión local; Avila conserva Neutral. Los ejemplos contextuales y la comparación de temas usan esos aliases globales. Dropdown y SelectableField corrigen la simetría con inset de 8 px por lado y radio interior de 16 px, sin padding lateral asimétrico.

El Playground y sus controles se muestran juntos en Overview en los 32 componentes. Toggle Button e Icon Toggle Button sincronizan el clic con los args de Storybook, por lo que la selección y los controles reflejan el mismo valor. Select Input separa apertura, hover, selección y foco: abrir no añade un borde verde, el foco del campo es un único contorno interior y las filas solo muestran contorno con foco de teclado real; el resaltado de puntero usa fondo y la selección añade check.

Las listas de Select Input y Dropdown comparten `useScrollFade` y `.ds-scroll-fade`, con el comportamiento de referencia de [shadcn scroll-fade](https://ui.shadcn.com/docs/utils/scroll-fade). La máscara se limita al viewport interior, mide las distancias de scroll y alcanza como máximo Spacing/Base (16 px) por extremo. ResizeObserver y MutationObserver actualizan esas distancias al cambiar el tamaño o filtrar el contenido; las listas cortas quedan sin desvanecimiento también en navegadores sin scroll timelines. La integración incluye los dropdowns de Search Input, Phone Number Input y el panel de notificaciones Custom. No se importan las variantes globales de shadcn ni se cambian los tokens existentes. Select Input conserva la región de estado vacía, pero aplica el padding únicamente a su mensaje visible. «View in Figma» usa Valle 600 en su borde.

El catálogo utiliza 32 escenas SVG decorativas de 320 × 192 con Poppins, iconos Lucide, paneles, superficies y estados del DS. Las escenas muestran el componente en contexto y heredan los colores semánticos; el enlace de la tarjeta es su único elemento interactivo. Se revisaron renders conjuntos en Avila claro y oscuro. El tema global se entrega también al gestor; la configuración de manager requiere reiniciar el servidor de Storybook para reflejar cambios de configuración en una sesión existente.
