# Ávila DS

Componentes React + TypeScript, tokens y cuatro temas basados en [Ávila Design System (Community)](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/Avila-Design-System--Community-). En Storybook puedes probarlos y copiar sus ejemplos. Empieza por **Get started / Overview** o busca un componente en **Components / Overview**.

## Inicio rápido

Requiere Node.js 20.19 o superior en la rama 20, o 22.12 o superior.

```bash
npm ci
npm run storybook
```

Storybook queda en `http://localhost:6006`. En la toolbar se elige el tema: **Avila**, **Base**, **Avila Dark** o **Base Dark**.

## Publicación en Cloudflare

Storybook público: [avila.maxavend.com](https://avila.maxavend.com).

Acceso alternativo: [avila-storybook.maxavend.workers.dev](https://avila-storybook.maxavend.workers.dev), disponible también mientras se propaga el DNS del dominio personalizado.

Se sirve como sitio estático desde el Worker `avila-storybook`. `wrangler.jsonc` configura los archivos de `storybook-static/` y el subdominio personalizado con HTTPS.

```bash
npx wrangler login  # solo la primera vez, con acceso a la cuenta de maxavend.com
npm run deploy
```

El comando reconstruye Storybook y publica la versión local actual. Los despliegues son manuales; hacer push al repositorio ejecuta las validaciones, pero no publica.

En este equipo, el perfil de la cuenta del dominio es `maxavend-domain`: usa `npm run deploy -- --profile maxavend-domain`.

Las políticas de seguridad, caché, fuentes locales y resolución adaptativa del shader se documentan en [docs/deployment.md](docs/deployment.md).

## Qué incluye

- **32 de las 38 familias del Figma**, agrupadas como en el archivo: Actions, Data Display, Feedback, Forms y Navigation.
- **Tokens sincronizados con el Figma**: 193 Primitive y 153 Semantic en cuatro modos, más los estilos de texto y efecto, como snapshot DTCG en `src/design-tokens/figma/`.
- **Utilidades Tailwind con los nombres del Figma**: `Color/Primary/Background/Default` es `bg-primary-background-default`.
- React 19, TypeScript strict, Tailwind CSS v4 y Storybook 10.

## Uso

```tsx
import { Button, TextInput } from './src/components';

export function Example() {
  return (
    <form className="grid gap-medium">
      <TextInput label="Correo electrónico" type="email" required />
      <Button type="submit" label="Continuar" />
    </form>
  );
}
```

Los estilos se cargan desde `src/index.css`. El tema se aplica en cualquier contenedor con ambos atributos:

```html
<body data-brand="avila" data-appearance="light">
  <aside data-brand="base" data-appearance="dark">…</aside>
</body>
```

El paquete no se publica en npm: `src/components/index.ts` es la entrada de código fuente.

## Catálogo

| Grupo | Componentes | Pendientes del Figma |
| --- | --- | --- |
| Actions | ActionIcon, Button, IconButton, IconToggleButton, KeyButton, ToggleButton | — |
| Data Display | Avatar, Badge, Chip, Divider, Image, ItemList (List), Text (Body Text), Tooltip | Avatar Group, Image Card |
| Feedback | Spinner (Loader), Toast | Notification |
| Forms | Calendar, Checkbox, DatePicker, Dropdown, HelpText, PasswordInput, PhoneNumberInput, Radiobutton, SearchInput, SelectInput, Switch (Toggle), TextArea, TextInput | Upload Input |
| Navigation | BottomNavbar, Breadcrumb, Tabs | — |
| Utilities | — | Scrollbar, Swap |

El estado de cada componente frente a su nodo Figma está en [docs/components.md](docs/components.md).

## Tokens

```bash
npm run tokens         # regenera el CSS desde el snapshot del Figma
npm run check:tokens   # valida el snapshot contra la huella del Figma y el uso en src/
```

Detalles, reglas de elección y migración de nombres: [docs/tokens.md](docs/tokens.md).

## Calidad

```bash
npm run check   # tokens + patterns + docs + tipos + pruebas + Storybook + enlaces
```

## Documentación

[Reglas de diseño](DESIGN.md) · [Tokens](docs/tokens.md) · [Componentes](docs/components.md) · [Arquitectura](docs/architecture.md) · [Accesibilidad](docs/accessibility.md) · [Contribución](docs/contributing.md) · [Changelog](docs/changelog.md)

## Alcance y atribución

Biblioteca personal de componentes y documentación. No incluye pantallas de negocio, datos de usuarios ni assets corporativos. Las fuentes (Poppins, Nunito) se cargan desde Google Fonts y las dependencias mantienen sus licencias. Revisa permisos y licencias antes de distribuir el sistema o reutilizar recursos de terceros.
