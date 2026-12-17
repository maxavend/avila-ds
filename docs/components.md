# Componentes: Figma ↔ código

Fuente: [Ávila Design System (Community)](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/Avila-Design-System--Community-). El archivo agrupa 38 familias en seis categorías; la biblioteca implementa 32. El enlace de cada familia abre su página en Figma.

Estados de la columna **Tokens**:
- **Figma**: los colores, radios, sombras y tipografía usan los roles que el componente usa en Figma (verificado contra los bindings de variables de sus variantes).
- **Migrado**: usa tokens del Figma por equivalencia de nombre, sin comparación por variante.

**Revisión visual** registra la comparación de anatomía, medidas y estados contra el nodo. Mientras diga *Pendiente*, la geometría es provisional.

| Grupo | Familia Figma | Componente | Tokens | Revisión visual |
| --- | --- | --- | --- | --- |
| Actions | [Action Icon](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-411) | `ActionIcon` | Migrado | Pendiente |
| Actions | [Button](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-412) | `Button` | **Figma** | Colores por variante/estado verificados en 4 temas |
| Actions | [Icon Button](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-413) | `IconButton` | Migrado | Pendiente |
| Actions | [Icon Toggle Button](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-414) | `IconToggleButton` | Migrado | Pendiente |
| Actions | [Key Button](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-418) | `KeyButton` | Migrado | Pendiente |
| Actions | [Toggle Button](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-415) | `ToggleButton` | Migrado | Pendiente |
| Data Display | [Avatar](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4691) | `Avatar` | **Figma** (Nunito Bold UI/*) | Pendiente |
| Data Display | [Avatar Group](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4692) | — | — | Sin implementar |
| Data Display | [Body Text](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4693) | `Text` | **Figma** (estilos de texto) | Pendiente |
| Data Display | [Badge](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-420) | `Badge` | Migrado | Pendiente |
| Data Display | [Chip](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4694) | `Chip` | Migrado | Pendiente |
| Data Display | [Divider](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4695) | `Divider` | Migrado | Pendiente |
| Data Display | [Image](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4696) | `Image` | Migrado | Pendiente |
| Data Display | [Image Card](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4715) | — | — | Sin implementar |
| Data Display | [List](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4697) | `ItemList` | Migrado | Pendiente |
| Data Display | [Tooltip](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-422) | `Tooltip` | **Figma** (elevation/down/m) | Pendiente |
| Feedback | [Loader](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-421) | `Spinner` | Migrado | Pendiente |
| Feedback | [Notification](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4698) | — | — | Sin implementar (no equivale a Toast) |
| Feedback | [Toast](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4700) | `Toast` | **Figma** (Level 1, elevation/down/l) | Pendiente |
| Forms | [Calendar](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1788) | `Calendar` | Migrado | Pendiente |
| Forms | [Checkbox](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1789) | `Checkbox` | **Figma** (Primary activo, foco Effect/Focus) | Pendiente |
| Forms | [Date Picker](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1790) | `DatePicker` | **Figma** (estados de campo) | Pendiente |
| Forms | [Dropdown](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1791) | `Dropdown` | **Figma** (Level 1) | Pendiente |
| Forms | [Help Text](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1792) | `HelpText` | Migrado | Pendiente |
| Forms | [Password Input](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1793) | `PasswordInput` | **Figma** (estados de campo) | Pendiente |
| Forms | [Phone Number Input](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1794) | `PhoneNumberInput` | **Figma** (estados de campo) | Pendiente |
| Forms | [Radiobutton](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1795) | `Radiobutton` | Migrado (foco Effect/Focus) | Pendiente |
| Forms | [Search Input](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1796) | `SearchInput` | Migrado | Pendiente |
| Forms | [Select Input](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1797) | `SelectInput` | **Figma** (estados de campo) | Pendiente |
| Forms | [Text Area](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1798) | `TextArea` | **Figma** (estados de campo) | Pendiente |
| Forms | [Text Input](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1799) | `TextInput` | **Figma** (estados de campo) | Pendiente |
| Forms | [Toggle](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1800) | `Switch` | **Figma** (track, thumb, disabled) | Thumb y foco verificados en Avila/Avila Dark |
| Forms | [Upload Input](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-1801) | — | — | Sin implementar |
| Navigation | [Bottom Nav](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-416) | `BottomNavbar` | Migrado | Pendiente |
| Navigation | [Breadcrumb](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-417) | `Breadcrumb` | Migrado | Pendiente |
| Navigation | [Tabs](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-419) | `Tabs` | Migrado | Pendiente |
| Utilities | [Scrollbar](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-7451) | — | — | Sin implementar |
| Utilities | [Swap](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-4699) | — | — | Sin implementar (existe `IconSwap` interno) |

La página [Themes & QA](https://www.figma.com/design/RVWrmLTShZ3UuEg2nzmqrg/?node-id=19989-6998) del Figma compara las 38 familias en los cuatro temas y es la referencia para cerrar cada revisión.

## Estados de campo

Text Input, Password Input, Phone Number Input, Select Input, Text Area y Date Picker comparten los estados del nodo Text Input. Por decisión editorial de la implementación, el borde de reposo y hover usa Soft; esta adaptación local todavía no está sincronizada con Figma:

| Estado | Fondo | Borde | Efecto |
| --- | --- | --- | --- |
| Default | Surface/Level 0 | Neutral/Border/Soft | — |
| Hover | Surface/Level 0 | Neutral/Border/Soft | elevation/down/s |
| Pressed (foco) | Surface/Level 0 | Primary/Border/Default | — |
| Error / Success | Surface/Level 0 | Danger / Success Border/Default | — |
| ReadOnly / Disabled | Surface/Level 0 | Neutral/Border/State/Disabled | — (texto State/Disabled si está deshabilitado) |

## Cerrar una revisión visual

Abre la story y el nodo Figma en el mismo tema y compara:

- anatomía, dimensiones, espaciado y radio;
- estilo de texto, peso y color;
- iconos, bordes y elevación;
- los estados que apliquen: default, hover, pressed, focus visible, disabled, error y loading;
- texto largo, viewport estrecho y los cuatro temas.

Registra en esta tabla la fecha y las diferencias que queden. Una equivalencia de propósito no demuestra paridad de geometría.

## Decisiones de alcance

- `Toast` no equivale a Notification ni `BottomNavbar` a un Bottom Sheet.
- Los átomos (`CheckboxAtom`, `TabItem`…), `Icon`, `IconBox` e `IconSwap` son internos y no forman parte de `src/components/index.ts`.
- El nombre del componente en código se conserva cuando difiere del Figma (`Spinner` ↔ Loader, `Switch` ↔ Toggle, `ItemList` ↔ List, `Text` ↔ Body Text) para no romper la API. Storybook agrupa las stories con las categorías del Figma.
