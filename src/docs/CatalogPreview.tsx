import { useId, type ReactNode } from 'react';
import { ArrowRight, Bell, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Command, Eye, Folder, Heart, Home, LayoutGrid, LockKeyhole, Mail, MoreHorizontal, Plus, Search, Settings, ShieldCheck, SlidersHorizontal, Sparkles, Upload, User, X } from 'lucide-react';
import { brandShaderContents } from './brandShader';
import { useFoundationMode } from './foundations/useFoundationMode';
import './catalog-preview.css';

const c = {
  brand: 'var(--avila-semantic-color-primary-background-default)',
  ink: 'var(--avila-semantic-color-primary-text-default)',
  soft: 'var(--avila-semantic-color-primary-background-soft)',
  subtle: 'var(--avila-semantic-color-primary-background-subtle)',
  paper: 'var(--avila-semantic-color-neutral-background-surface-level-0)',
  canvas: 'var(--avila-semantic-color-neutral-background-canvas)',
  quiet: 'var(--avila-semantic-color-neutral-background-soft)',
  border: 'var(--avila-semantic-color-neutral-border-soft)',
  headline: 'var(--avila-semantic-color-neutral-text-headline)',
  text: 'var(--avila-semantic-color-neutral-text-default)',
  muted: 'var(--avila-semantic-color-neutral-text-soft)',
  white: 'var(--avila-semantic-color-neutral-text-contrast)',
  danger: 'var(--avila-semantic-color-danger-background-default)',
};
function Panel({ x = 40, y = 30, w = 240, h = 132, children }: { x?: number; y?: number; w?: number; h?: number; children?: ReactNode }) {
  return <g><rect x={x} y={y} width={w} height={h} rx={16} fill={c.paper} />{children}</g>;
}
function Copy({ x, y, children, size = 12, fill = c.text, weight = 400, anchor = 'start' }: { x: number; y: number; children: ReactNode; size?: number; fill?: string; weight?: number; anchor?: 'start' | 'middle' | 'end' }) {
  return <text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight} textAnchor={anchor}>{children}</text>;
}
function Bar({ x, y, w, h = 5, fill = c.quiet }: { x: number; y: number; w: number; h?: number; fill?: string }) { return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />; }
function Pill({ x, y, w, label, selected = false }: { x: number; y: number; w: number; label: string; selected?: boolean }) {
  return <g><rect x={x} y={y} width={w} height={30} rx={15} fill={selected ? c.brand : c.subtle} /><Copy x={x + w / 2} y={y + 19} size={11} fill={selected ? c.white : c.ink} weight={500} anchor="middle">{label}</Copy></g>;
}
function Avatar({ x, y, initials = 'SA', r = 18, strong = false }: { x: number; y: number; initials?: string; r?: number; strong?: boolean }) {
  return <g><circle cx={x} cy={y} r={r} fill={strong ? c.brand : c.soft} /><Copy x={x} y={y + 4} size={r * .65} weight={500} fill={strong ? c.white : c.ink} anchor="middle">{initials}</Copy></g>;
}
function ShaderPreview() {
  const [mode] = useFoundationMode();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return <svg x={36} y={24} width={248} height={144} viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" overflow="hidden" dangerouslySetInnerHTML={{ __html: brandShaderContents(mode, false, `catalog-${uid}`) }} />;
}
function Field({ label, value, icon, children }: { label: string; value: string; icon?: ReactNode; children?: ReactNode }) {
  return <Panel x={28} y={20} w={264} h={152}><Copy x={50} y={48} weight={500}>{label}</Copy><rect x={50} y={64} width={220} height={44} rx={12} fill={c.paper} stroke={c.border} /><Copy x={65} y={92} size={12}>{value}</Copy>{icon}{children ?? <><Bar x={50} y={136} w={105} /><Bar x={161} y={136} w={60} /></>}</Panel>;
}

/** Decorative vector scenes: one shared visual grammar, no nested controls in the card link. */
export function CatalogPreview({ name }: { name: string }) {
  const uid = useId();
  const clip = `${uid}-image`;
  let scene: ReactNode;
  switch (name) {
    case 'ActionIcon': scene = <><Panel x={32} y={56} w={256} h={80}><Folder x={51} y={81} size={28} color={c.ink} /><Bar x={92} y={84} w={66} /><Bar x={92} y={99} w={89} /><path d="M202 77v38" stroke={c.border} /><rect x={218} y={70} width={52} height={52} rx={16} fill={c.subtle} /><Bell x={231} y={83} size={26} /><circle cx={260} cy={77} r={7} fill={c.danger} stroke={c.paper} strokeWidth={3} /></Panel><Bar x={64} y={151} w={192} /></>; break;
    case 'Button': scene = <Panel><Copy x={60} y={57} weight={500} fill={c.headline}>Un paso más</Copy><Bar x={60} y={72} w={161} /><Bar x={60} y={85} w={115} /><rect x={129} y={106} width={131} height={38} rx={12} fill={c.brand} /><Copy x={186} y={130} fill={c.white} weight={500} anchor="middle">Continuar</Copy><ArrowRight x={229} y={117} size={16} color={c.white} /><Copy x={73} y={130} size={11} fill={c.muted}>Volver</Copy></Panel>; break;
    case 'IconButton': scene = <><Panel x={42} y={49} w={236} h={94}><Copy x={62} y={79} weight={500}>Tu biblioteca</Copy><Bar x={62} y={92} w={92} /><Bar x={62} y={107} w={62} /><circle cx={234} cy={96} r={28} fill={c.brand} /><Search x={221} y={83} size={26} color={c.white} /></Panel></>; break;
    case 'IconToggleButton': scene = <><Panel x={36} y={45} w={116} h={104}><circle cx={94} cy={83} r={24} fill={c.brand} /><Heart x={83} y={72} size={22} color={c.white} fill={c.white} /><Copy x={94} y={127} size={11} anchor="middle" fill={c.ink}>Favorito</Copy></Panel><Panel x={168} y={45} w={116} h={104}><circle cx={226} cy={83} r={24} fill={c.canvas} /><Heart x={215} y={72} size={22} /><Copy x={226} y={127} size={11} anchor="middle" fill={c.muted}>Sin seleccionar</Copy></Panel></>; break;
    case 'KeyButton': scene = <><rect x={53} y={55} width={68} height={73} rx={13} fill={c.quiet} stroke={c.border} /><rect x={53} y={49} width={68} height={73} rx={13} fill={c.paper} stroke={c.border} /><Command x={75} y={72} size={24} color={c.muted} /><Plus x={143} y={79} size={24} color={c.muted} /><rect x={191} y={55} width={76} height={73} rx={13} fill={c.soft} stroke={c.border} /><rect x={191} y={49} width={76} height={73} rx={13} fill={c.paper} stroke={c.border} /><Copy x={229} y={92} size={26} anchor="middle" fill={c.ink} weight={500}>K</Copy></>; break;
    case 'ToggleButton': scene = <Panel x={28} y={42} w={264} h={109}><Copy x={48} y={69} weight={500}>Tu vista, a tu manera</Copy><rect x={48} y={88} width={130} height={38} rx={19} fill={c.soft} /><Check x={61} y={99} size={16} /><Copy x={85} y={111} fill={c.ink} size={11} weight={500}>Solo favoritos</Copy><rect x={188} y={88} width={84} height={38} rx={19} fill={c.paper} stroke={c.border} /><Copy x={230} y={111} anchor="middle" size={11}>Recientes</Copy></Panel>; break;
    case 'Avatar': scene = <Panel x={41} y={36} w={238} h={121}><Copy x={61} y={63} weight={500}>Un equipo, muchas ideas</Copy><Avatar x={102} y={106} r={25} strong /><g stroke={c.paper} strokeWidth={4}><circle cx={145} cy={106} r={25} fill={c.soft} /><circle cx={188} cy={106} r={25} fill={c.quiet} /></g><Copy x={145} y={111} size={15} anchor="middle" fill={c.ink}>DR</Copy><User x={176} y={94} size={24} color={c.muted} /><circle cx={214} cy={85} r={6} fill={c.brand} stroke={c.paper} strokeWidth={3} /></Panel>; break;
    case 'Badge': scene = <Panel x={36} y={44} w={248} h={104}><rect x={54} y={69} width={52} height={52} rx={16} fill={c.subtle} /><Bell x={67} y={82} size={26} /><circle cx={101} cy={71} r={12} fill={c.brand} stroke={c.paper} strokeWidth={3} /><Copy x={101} y={75} size={10} fill={c.white} anchor="middle">3</Copy><Copy x={124} y={88} weight={500}>Todo al día</Copy><Pill x={124} y={100} w={93} label="3 novedades" /></Panel>; break;
    case 'Chip': scene = <Panel x={30} y={37} w={260} h={119}><Copy x={50} y={64} weight={500}>Ideas que conectan</Copy><Pill x={50} y={80} w={93} label="Diseño" selected /><Pill x={151} y={80} w={116} label="Desarrollo" /><rect x={50} y={121} width={118} height={24} rx={12} fill={c.canvas} /><Copy x={63} y={137} size={10}>Investigación</Copy><X x={148} y={127} size={12} color={c.muted} /></Panel>; break;
    case 'Divider': scene = <Panel x={50} y={25} w={220} h={143}><Copy x={70} y={55} weight={500}>Cada cosa en su lugar</Copy><Bar x={70} y={70} w={126} /><path d="M70 96h180" stroke={c.border} /><Bar x={70} y={115} w={146} /><Bar x={70} y={130} w={92} /><path d="M70 96h42" stroke={c.ink} strokeWidth={2} /></Panel>; break;
    case 'Image': scene = <><defs><clipPath id={clip}><rect x={36} y={24} width={248} height={144} rx={16} /></clipPath></defs><g clipPath={`url(#${clip})`}><ShaderPreview /></g></>; break;
    case 'ItemList': scene = <Panel x={34} y={26} w={252} h={140}><Copy x={54} y={52} weight={500}>Todo en tu espacio</Copy>{[72,113].map((y,i)=><g key={y}><rect x={51} y={y} width={218} height={36} rx={9} fill={i ? c.paper : c.subtle} /><Folder x={61} y={y+9} size={18} /><Copy x={91} y={y+16} size={11} weight={500}>{i ? 'Recursos' : 'Proyectos'}</Copy><Bar x={91} y={y+24} w={i ? 69 : 91} h={4} /><ChevronRight x={244} y={y+10} size={16} color={c.muted} /></g>)}</Panel>; break;
    case 'Text': scene = <Panel x={44} y={25} w={232} h={143}><Copy x={64} y={96} size={52} fill={c.ink} weight={500}>Aa</Copy><Bar x={165} y={60} w={75} h={5} /><Bar x={165} y={76} w={55} h={5} /><Copy x={64} y={124} size={15} fill={c.headline} weight={500}>Cada palabra cuenta</Copy><Bar x={64} y={140} w={164} h={4} /></Panel>; break;
    case 'Tooltip': scene = <><Panel x={45} y={76} w={230} h={75}><Copy x={64} y={108} weight={500}>Comparte una idea</Copy><Bar x={64} y={122} w={93} /><circle cx={241} cy={113} r={18} fill={c.canvas} /><Upload x={232} y={104} size={18} /><rect x={136} y={29} width={144} height={36} rx={10} fill={c.brand} /><path d="m234 65 7 8 7-8" fill={c.brand} /><Copy x={208} y={52} anchor="middle" fill={c.white} size={11}>Compartir con el equipo</Copy></Panel></>; break;
    case 'Spinner': scene = <Panel x={55} y={35} w={210} h={123}><circle cx={160} cy={82} r={22} fill="none" stroke={c.soft} strokeWidth={5} /><path d="M160 60a22 22 0 0 1 22 22" fill="none" stroke={c.brand} strokeWidth={5} strokeLinecap="round" /><Copy x={160} y={128} size={12} anchor="middle">Preparando tu espacio</Copy></Panel>; break;
    case 'Toast': scene = <><Panel x={48} y={30} w={224} h={114}><Bar x={67} y={52} w={117} /><Bar x={67} y={66} w={164} /><Bar x={67} y={82} w={141} /></Panel><Panel x={28} y={94} w={264} h={67}><circle cx={58} cy={127} r={17} fill={c.soft} /><Check x={49} y={118} size={18} /><Copy x={85} y={121} weight={500} fill={c.headline}>Cambios guardados</Copy><Copy x={85} y={139} size={10} fill={c.muted}>Todo está listo para continuar</Copy><X x={262} y={119} size={15} color={c.muted} /></Panel></>; break;
    case 'Calendar': scene = <><Panel x={66} y={12} w={188} h={167}><Copy x={91} y={39} size={12} weight={500}>Octubre</Copy><ChevronLeft x={201} y={27} size={15} /><ChevronRight x={226} y={27} size={15} />{['L','M','X','J','V','S','D'].map((d,i)=><Copy key={d} x={86+i*24.5} y={64} size={9} fill={c.muted} anchor="middle">{d}</Copy>)}{Array.from({length:28},(_,i)=>{const x=86+i%7*24.5,y=84+Math.floor(i/7)*24;return <g key={i}>{i===15&&<rect x={x-10} y={y-12} width={21} height={21} rx={7} fill={c.brand} />}<Copy x={x} y={y+2} size={9} anchor="middle" fill={i===15?c.white:c.text}>{i+1}</Copy></g>;})}</Panel></>; break;
    case 'Checkbox': scene = <Panel x={44} y={29} w={232} h={135}><Copy x={64} y={56} weight={500}>Lo que quieres recibir</Copy>{['Novedades del producto','Consejos para tu equipo'].map((label,i)=><g key={label}><rect x={64} y={76+i*38} width={21} height={21} rx={6} fill={i?c.paper:c.brand} stroke={i?c.border:c.brand} /><Check x={67} y={79} size={15} color={i?c.paper:c.white} /><Copy x={98} y={90+i*38} size={11}>{label}</Copy></g>)}</Panel>; break;
    case 'Radiobutton': scene = <Panel x={44} y={29} w={232} h={135}><Copy x={64} y={56} weight={500}>Elige cómo empezar</Copy>{['Un espacio para ti','Un espacio para tu equipo'].map((label,i)=><g key={label}><circle cx={75} cy={87+i*38} r={10} fill={c.paper} stroke={i?c.border:c.brand} strokeWidth={i?1:2} />{!i&&<circle cx={75} cy={87} r={5} fill={c.brand} />}<Copy x={98} y={91+i*38} size={11}>{label}</Copy></g>)}</Panel>; break;
    case 'Switch': scene = <Panel x={44} y={36} w={232} h={120}><Copy x={64} y={64} weight={500}>Un espacio a tu manera</Copy>{['Notificaciones','Modo concentración'].map((label,i)=><g key={label}><Copy x={64} y={96+i*33} size={11}>{label}</Copy><rect x={211} y={80+i*33} width={43} height={25} rx={12.5} fill={i?c.quiet:c.brand} /><circle cx={i?224:241} cy={92.5+i*33} r={9} fill={c.white} /></g>)}</Panel>; break;
    case 'TextInput': scene = <Field label="Nombre completo" value="Samus Aran" icon={<User x={239} y={77} size={18} color={c.muted} />} />; break;
    case 'SearchInput': scene = <><Panel x={35} y={29} w={250} h={133}><rect x={50} y={44} width={220} height={39} rx={11} fill={c.canvas} /><Search x={62} y={55} size={17} color={c.muted} /><Copy x={89} y={68} size={12}>Buscar una idea</Copy><SlidersHorizontal x={239} y={56} size={16} /><Folder x={62} y={101} size={18} /><Copy x={91} y={114} size={11}>Biblioteca de componentes</Copy><Bar x={91} y={125} w={105} /><ChevronRight x={242} y={102} size={17} color={c.muted} /></Panel></>; break;
    case 'PasswordInput': scene = <Field label="Contraseña" value="••••••••••" icon={<Eye x={239} y={77} size={18} color={c.muted} />}><ShieldCheck x={51} y={130} size={16} /><Copy x={75} y={142} size={10} fill={c.ink}>Tu cuenta, protegida</Copy></Field>; break;
    case 'PhoneNumberInput': scene = <Field label="Número de teléfono" value="+56" icon={<><path d="M113 76v22" stroke={c.border} /><ChevronDown x={92} y={81} size={13} color={c.muted} /><Copy x={121} y={92}>9 1234 5678</Copy></>} />; break;
    case 'SelectInput': scene = <Panel x={28} y={8} w={264} h={176}>
      <Copy x={48} y={22} weight={500}>Tu espacio de trabajo</Copy>
      <rect x={48} y={32} width={224} height={36} rx={12} fill={c.paper} stroke={c.border} />
      <Copy x={62} y={55}>Diseño</Copy><ChevronUp x={246} y={42} size={16} color={c.muted} />
      <rect x={48} y={76} width={224} height={108} rx={12} fill={c.paper} stroke={c.border} />
      {['Diseño', 'Producto', 'Desarrollo'].map((label, index) => <g key={label}>
        {index === 0 && <rect x={56} y={84} width={208} height={28} rx={8} fill={c.subtle} />}
        <Copy x={70} y={102 + index * 32} size={11} fill={index === 0 ? c.ink : c.text} weight={index === 0 ? 500 : 400}>{label}</Copy>
        {index === 0 && <Check x={240} y={90} size={16} color={c.ink} />}
      </g>)}
    </Panel>; break;
    case 'DatePicker': scene = <Field label="Fecha de entrega" value="26 de octubre" icon={<CalendarDays x={239} y={77} size={18} />}><Pill x={50} y={130} w={72} label="Hoy" /><Pill x={138} y={130} w={96} label="Mañana" /></Field>; break;
    case 'TextArea': scene = <Panel x={36} y={22} w={248} h={148}><Copy x={56} y={48} weight={500}>Cuéntanos tu idea</Copy><rect x={56} y={61} width={208} height={70} rx={11} fill={c.paper} stroke={c.border} /><Copy x={69} y={82} size={11}>Todo empieza con una idea.</Copy><Bar x={69} y={94} w={149} h={4} /><Bar x={69} y={107} w={104} h={4} /><path d="m250 120 6-6m-1 8 4-4" stroke={c.border} /><Copy x={264} y={151} size={9} fill={c.muted} anchor="end">28 / 200</Copy></Panel>; break;
    case 'Dropdown': scene = <><Panel x={69} y={18} w={183} h={156} />{[{Icon:User,label:'Mi cuenta'},{Icon:Settings,label:'Preferencias'},{Icon:Folder,label:'Mi espacio'}].map(({Icon,label},i)=><g key={label}>{i===1&&<rect x={78} y={75} width={165} height={40} rx={11} fill={c.subtle} />}<Icon x={93} y={40+i*44} size={19} color={i===1?c.ink:c.muted} /><Copy x={125} y={54+i*44} size={12} fill={i===1?c.ink:c.text} weight={i===1?500:400}>{label}</Copy></g>)}</>; break;
    case 'HelpText': scene = <><Field label="Correo electrónico" value="samus@ejemplo.com" icon={<Mail x={239} y={77} size={18} color={c.muted} />} /><rect x={43} y={124} width={234} height={33} rx={9} fill={c.subtle} /><LockKeyhole x={55} y={133} size={15} /><Copy x={79} y={145} size={10} fill={c.ink}>Tu información está en buenas manos</Copy></>; break;
    case 'BottomNavbar': scene = <><Panel x={34} y={28} w={252} h={136}><Bar x={55} y={48} w={119} /><Bar x={55} y={63} w={79} /><path d="M35 91h250" stroke={c.border} /><rect x={49} y={105} width={56} height={26} rx={13} fill={c.soft} /><Home x={69} y={110} size={16} /><Search x={152} y={110} size={16} color={c.muted} /><User x={234} y={110} size={16} color={c.muted} /><Copy x={77} y={149} size={9} fill={c.ink} anchor="middle">Inicio</Copy><Copy x={160} y={149} size={9} fill={c.muted} anchor="middle">Buscar</Copy><Copy x={242} y={149} size={9} fill={c.muted} anchor="middle">Perfil</Copy></Panel></>; break;
    case 'Breadcrumb': scene = <Panel x={34} y={41} w={252} h={109}><Home x={53} y={60} size={15} color={c.muted} /><ChevronRight x={80} y={61} size={13} color={c.muted} /><Copy x={104} y={73} size={11} fill={c.muted}>Espacio</Copy><ChevronRight x={156} y={61} size={13} color={c.muted} /><Copy x={181} y={73} size={11} fill={c.ink} weight={500}>Proyectos</Copy><Copy x={53} y={111} size={18} weight={500} fill={c.headline}>Un lugar para crear</Copy><Bar x={53} y={127} w={144} /></Panel>; break;
    case 'Tabs': scene = <Panel x={36} y={34} w={248} h={124}><Copy x={57} y={62} weight={500}>Todo sobre tu proyecto</Copy><Copy x={57} y={92} size={11} fill={c.ink} weight={500}>General</Copy><Copy x={135} y={92} size={11} fill={c.muted}>Actividad</Copy><MoreHorizontal x={244} y={79} size={17} color={c.muted} /><path d="M53 105h214" stroke={c.border} /><path d="M57 105h48" stroke={c.brand} strokeWidth={3} strokeLinecap="round" /><Bar x={57} y={124} w={139} /><Bar x={57} y={137} w={96} /></Panel>; break;
    default: scene = <><LayoutGrid x={136} y={72} size={48} /><Sparkles x={196} y={42} size={20} /></>;
  }
  return <svg className="catalog-art" viewBox="0 0 320 192" fill="none" color={c.ink} strokeWidth={1.7} aria-hidden="true" focusable="false" data-component={name}>
    {scene}
  </svg>;
}
