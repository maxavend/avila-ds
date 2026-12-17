export const catalogGroups = ['Actions', 'Data Display', 'Feedback', 'Forms', 'Navigation'] as const;
export type CatalogGroup = typeof catalogGroups[number];
export type CatalogEntry = { name: string; group: CatalogGroup; href: string; description: string };

export const catalogEntries: CatalogEntry[] = [
  {
    "name": "ActionIcon",
    "group": "Actions",
    "href": "./?path=/docs/components-actions-actionicon--docs",
    "description": "Una acción con icono para barras de herramientas. Puede mostrar un punto o un contador de notificaciones."
  },
  {
    "name": "Button",
    "group": "Actions",
    "href": "./?path=/docs/components-actions-button--docs",
    "description": "Un botón para guardar, enviar, eliminar o ejecutar otra acción."
  },
  {
    "name": "IconButton",
    "group": "Actions",
    "href": "./?path=/docs/components-actions-iconbutton--docs",
    "description": "Un botón sin texto visible para acciones que se reconocen por su icono, como buscar o cerrar."
  },
  {
    "name": "IconToggleButton",
    "group": "Actions",
    "href": "./?path=/docs/components-actions-icontogglebutton--docs",
    "description": "Un botón con icono para activar o desactivar una opción, como marcar un favorito."
  },
  {
    "name": "KeyButton",
    "group": "Actions",
    "href": "./?path=/docs/components-actions-keybutton--docs",
    "description": "Un botón con aspecto de tecla para mostrar o ejecutar un atajo."
  },
  {
    "name": "ToggleButton",
    "group": "Actions",
    "href": "./?path=/docs/components-actions-togglebutton--docs",
    "description": "Un botón con etiqueta para activar o desactivar una opción."
  },
  {
    "name": "Avatar",
    "group": "Data Display",
    "href": "./?path=/docs/components-data-display-avatar--docs",
    "description": "Una foto o unas iniciales para identificar a una persona."
  },
  {
    "name": "Badge",
    "group": "Data Display",
    "href": "./?path=/docs/components-data-display-badge--docs",
    "description": "Una etiqueta breve para mostrar un estado, una categoría o una cantidad."
  },
  {
    "name": "Chip",
    "group": "Data Display",
    "href": "./?path=/docs/components-data-display-chip--docs",
    "description": "Una etiqueta para filtros, selecciones o categorías, con cierre opcional."
  },
  {
    "name": "Divider",
    "group": "Data Display",
    "href": "./?path=/docs/components-data-display-divider--docs",
    "description": "Una línea para separar grupos de contenido."
  },
  {
    "name": "Image",
    "group": "Data Display",
    "href": "./?path=/docs/components-data-display-image--docs",
    "description": "Una imagen con un respaldo visual mientras carga o si falla."
  },
  {
    "name": "ItemList",
    "group": "Data Display",
    "href": "./?path=/docs/components-data-display-itemlist--docs",
    "description": "Una fila con texto, iconos y acciones opcionales para armar listas."
  },
  {
    "name": "Text",
    "group": "Data Display",
    "href": "./?path=/docs/components-data-display-text--docs",
    "description": "Los estilos de texto del sistema, con control sobre el elemento HTML."
  },
  {
    "name": "Tooltip",
    "group": "Data Display",
    "href": "./?path=/docs/components-data-display-tooltip--docs",
    "description": "Una aclaración breve para información que no necesita estar siempre visible."
  },
  {
    "name": "Spinner",
    "group": "Feedback",
    "href": "./?path=/docs/components-feedback-spinner--docs",
    "description": "Un indicador para mostrar que una operación sigue en curso."
  },
  {
    "name": "Toast",
    "group": "Feedback",
    "href": "./?path=/docs/components-feedback-toast--docs",
    "description": "Un aviso breve para confirmar una acción o comunicar un problema."
  },
  {
    "name": "Calendar",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-calendar--docs",
    "description": "Un calendario para elegir una fecha o un rango."
  },
  {
    "name": "Checkbox",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-checkbox--docs",
    "description": "Una casilla para elegir opciones independientes o aceptar una condición."
  },
  {
    "name": "DatePicker",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-datepicker--docs",
    "description": "Un campo que abre un calendario para elegir una fecha o un rango."
  },
  {
    "name": "Dropdown",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-dropdown--docs",
    "description": "Un panel desplegable para agrupar opciones o contenido."
  },
  {
    "name": "HelpText",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-helptext--docs",
    "description": "Una ayuda, un error o una confirmación junto a un campo."
  },
  {
    "name": "PasswordInput",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-passwordinput--docs",
    "description": "Un campo de contraseña con un botón para mostrarla u ocultarla."
  },
  {
    "name": "PhoneNumberInput",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-phonenumberinput--docs",
    "description": "Un campo de teléfono con prefijo y selector de país."
  },
  {
    "name": "Radiobutton",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-radiobutton--docs",
    "description": "Una opción dentro de un grupo donde solo se puede elegir una."
  },
  {
    "name": "SearchInput",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-searchinput--docs",
    "description": "Un campo de búsqueda con una acción para limpiar la consulta."
  },
  {
    "name": "SelectInput",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-selectinput--docs",
    "description": "Un selector para elegir una opción de una lista desplegable."
  },
  {
    "name": "Switch",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-switch--docs",
    "description": "Un interruptor para activar o desactivar una preferencia."
  },
  {
    "name": "TextArea",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-textarea--docs",
    "description": "Un campo de varias líneas para comentarios, descripciones y otras respuestas largas."
  },
  {
    "name": "TextInput",
    "group": "Forms",
    "href": "./?path=/docs/components-forms-textinput--docs",
    "description": "Un campo de una línea para nombres, correos y otros datos breves."
  },
  {
    "name": "BottomNavbar",
    "group": "Navigation",
    "href": "./?path=/docs/components-navigation-bottomnavbar--docs",
    "description": "Una barra inferior para cambiar entre las secciones principales."
  },
  {
    "name": "Breadcrumb",
    "group": "Navigation",
    "href": "./?path=/docs/components-navigation-breadcrumb--docs",
    "description": "La ruta hasta la página actual, con enlaces para volver a los niveles anteriores."
  },
  {
    "name": "Tabs",
    "group": "Navigation",
    "href": "./?path=/docs/components-navigation-tabs--docs",
    "description": "Pestañas para cambiar entre paneles relacionados sin salir de la vista."
  }
];
