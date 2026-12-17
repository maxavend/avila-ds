import '../patterns.css';
import { BrandArtwork } from '../BrandArtwork';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Button, Checkbox, HelpText, PasswordInput, TextInput } from '../../components';

export interface LoginValues {
  email: string;
  password: string;
  remember: boolean;
}

export interface LoginPatternProps {
  /** Resuelve al completar el acceso; la aplicación decide la navegación posterior. */
  onSubmit: (values: LoginValues) => void | Promise<void>;
  /** Habilita la recuperación; el servicio real debe devolver una respuesta que no revele si existe la cuenta. */
  onRequestPasswordReset?: (email: string) => void | Promise<void>;
  /** Bloqueo externo adicional; no anula una operación interna pendiente. */
  loading?: boolean;
  /** Mensaje apto para mostrar a la persona; la aplicación debe retirarlo cuando deje de aplicar. */
  error?: string;
  initialEmail?: string;
  initialView?: 'login' | 'recovery';
}

/** Composición de acceso y recuperación. No persiste credenciales ni realiza peticiones por sí misma. */
export function LoginPattern({ onSubmit, onRequestPasswordReset, loading = false, error, initialEmail = '', initialView = 'login' }: LoginPatternProps) {
  const uid = useId();
  const [view, setView] = useState<'login' | 'recovery'>(initialView === 'recovery' && onRequestPasswordReset ? 'recovery' : 'login');
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [pending, setPending] = useState(false);
  const [localError, setLocalError] = useState('');
  const [result, setResult] = useState('');
  const requestId = useRef(0);
  const submissionLock = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const hasChangedView = useRef(false);
  const busy = loading || pending;
  const visibleError = error || localError;
  const recovering = view === 'recovery';

  useEffect(() => () => { requestId.current += 1; }, []);
  useEffect(() => {
    if (hasChangedView.current) title.current?.focus();
  }, [view]);
  useEffect(() => {
    if (localError) feedback.current?.focus();
  }, [localError]);

  function clearFeedback() { setLocalError(''); setResult(''); }
  function changeView(next: 'login' | 'recovery') {
    if (busy) return;
    hasChangedView.current = true;
    setPassword('');
    clearFeedback();
    setView(next);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || submissionLock.current) return;
    submissionLock.current = true;
    const currentRequest = ++requestId.current;
    const values: LoginValues = { email: email.trim(), password, remember };
    clearFeedback();
    setPending(true);
    try {
      if (recovering) {
        if (!onRequestPasswordReset) {
          setLocalError('La recuperación no está disponible. Vuelve a iniciar sesión para continuar.');
          return;
        }
        await onRequestPasswordReset(values.email);
      } else {
        await onSubmit(values);
      }
      if (requestId.current !== currentRequest) return;
      setPassword('');
      setResult(recovering ? 'Si existe una cuenta con este correo, recibirás instrucciones para recuperar tu contraseña.' : 'Inicio de sesión completado.');
    } catch {
      if (requestId.current !== currentRequest) return;
      setLocalError(recovering ? 'No pudimos procesar la solicitud. Inténtalo de nuevo.' : 'No pudimos iniciar sesión. Revisa tus datos e inténtalo de nuevo.');
    } finally {
      if (requestId.current === currentRequest) {
        submissionLock.current = false;
        setPending(false);
      }
    }
  }

  return (
    <div className="pattern-page grid min-h-screen place-items-center bg-neutral-background-surface-level-0 p-medium font-sans text-neutral-text-default sm:p-large">
      <section className="grid w-full max-w-5xl gap-large lg:grid-cols-2" aria-labelledby={`${uid}-title`}>
        <aside className="pattern-login-feature hidden flex-col gap-large lg:flex" aria-label="Espacio de trabajo">
          <p className="m-0 text-body-small font-medium text-inherit">Avila · Tu espacio de trabajo</p>
          <BrandArtwork animated tone="deep" />
          <div className="pattern-login-feature-copy grid gap-medium">
            <p className="m-0 text-headline-h2 font-semibold text-inherit">Todo listo para continuar</p>
            <p className="m-0 text-body-base text-inherit">Accede a tus proyectos y mantén a tu equipo conectado desde un mismo lugar.</p>
          </div>
          <p className="m-0 text-body-small text-inherit">Una experiencia clara, desde el primer paso.</p>
        </aside>

        <div className="pattern-surface grid gap-large rounded-large border border-neutral-border-subtle bg-neutral-background-surface-level-0 p-large shadow-elevation-down-s">
          <header className="grid gap-small">
            <p className="pattern-kicker m-0 text-body-small font-medium text-primary-text-default">{recovering ? 'Recupera el acceso' : 'Acceso a tu cuenta'}</p>
            <h2 ref={title} id={`${uid}-title`} tabIndex={-1} className="pattern-title m-0 rounded-small text-headline-h3 font-semibold text-neutral-text-headline focus-visible:outline-2 focus-visible:outline-effect-focus">
              {recovering ? '¿Olvidaste tu contraseña?' : 'Bienvenido de nuevo'}
            </h2>
            <p id={`${uid}-intro`} className="pattern-lead m-0 text-body-base text-neutral-text-soft">
              {recovering ? 'Escribe tu correo y te ayudaremos a recuperar el acceso.' : 'Ingresa tus datos para continuar a tu espacio de trabajo.'}
            </p>
          </header>

          <form onSubmit={submit} aria-labelledby={`${uid}-title`} aria-describedby={`${uid}-intro`} aria-busy={busy} className="grid gap-medium">
            <TextInput
              id={`${uid}-email`} name="email" label="Correo electrónico" type="email" autoComplete="username"
              placeholder="nombre@ejemplo.com" required isMandatory disabled={busy} value={email}
              onChange={event => { setEmail(event.target.value); clearFeedback(); }}
            />
            {!recovering && <PasswordInput
              id={`${uid}-password`} name="password" label="Contraseña" autoComplete="current-password"
              required isMandatory disabled={busy} value={password}
              onChange={event => { setPassword(event.target.value); clearFeedback(); }}
            />}
            {!recovering && <div className="flex flex-wrap items-center justify-between gap-small">
              <Checkbox name="remember" label="Mantener la sesión" checked={remember} disabled={busy}
                onChange={event => { setRemember(event.target.checked); clearFeedback(); }} />
              {onRequestPasswordReset && <Button type="button" variant="Tertiary" size="S" label="Olvidé mi contraseña" disabled={busy} onClick={() => changeView('recovery')} />}
            </div>}
            {visibleError && <HelpText ref={feedback} state="Error" role="alert" tabIndex={-1} className="rounded-small focus-visible:outline-2 focus-visible:outline-effect-focus">{visibleError}</HelpText>}
            <Button type="submit" label={recovering ? 'Enviar instrucciones' : 'Iniciar sesión'} loading={busy} className="w-full" />
            {recovering && <Button type="button" variant="Tertiary" size="M" label="Volver a iniciar sesión" disabled={busy} onClick={() => changeView('login')} />}
          </form>
          <div role="status" className="min-h-6 text-body-small text-neutral-text-soft">
            {busy ? (recovering ? 'Procesando la solicitud…' : 'Iniciando sesión…') : !visibleError ? result : ''}
          </div>
          <p className="m-0 text-body-small text-neutral-text-soft">{recovering ? 'Revisa también la carpeta de correo no deseado.' : '¿Usas un equipo compartido? Deja desmarcada la opción de mantener la sesión.'}</p>
        </div>
      </section>
    </div>
  );
}
