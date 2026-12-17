/** Términos técnicos en inglés; las explicaciones y ejemplos de producto siguen en español. */
export const categoryLabels: Record<string, string> = {
  Acciones: 'Actions', Formularios: 'Forms', Navegación: 'Navigation',
  'Presentación de datos': 'Data Display', Feedback: 'Feedback',
  Fundamentos: 'Foundations', Patrones: 'Patterns',
};

/** Separa palabras para la presentación sin modificar nombres de API ni IDs. */
export function formatComponentName(name: string): string {
  return name.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2').replace(/([a-z0-9])([A-Z])/g, '$1 $2');
}

/** Normaliza etiquetas editoriales existentes. */
export const navigationLabels: Record<string, string> = {
  'En carga': 'Loading',
};
