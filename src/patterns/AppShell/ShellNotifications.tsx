import { useRef, useState } from 'react';
import { Popover } from '@base-ui/react/popover';
import { Avatar, Badge, Button, Dropdown, IconButton } from '../../components';
import './notifications.css';

const notifications = [
  { id: 'review', initials: 'SA', title: 'Nueva revisión de componentes', description: 'Samus compartió la última revisión de la biblioteca.', time: 'Hace 10 minutos', unread: true },
  { id: 'project', initials: 'DR', title: 'Proyecto actualizado', description: 'Diego actualizó el avance del portal de clientes.', time: 'Hace 1 hora', unread: false },
  { id: 'team', initials: 'ST', title: 'Recursos para tu equipo', description: 'Sofía añadió nuevas guías al espacio de trabajo.', time: 'Ayer', unread: false },
];

export function ShellNotifications({ open, onOpenChange, onViewActivity }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onViewActivity: () => void;
}) {
  const [allRead, setAllRead] = useState(false);
  const navigating = useRef(false);
  return <Popover.Root open={open} onOpenChange={next => {
    if (next) navigating.current = false;
    onOpenChange(next);
  }}>
    <Popover.Trigger render={<IconButton icon="Bell" variant="Tertiary" size="M" aria-label="Notificaciones" />} />
    <Popover.Portal>
      <Popover.Positioner side="bottom" align="end" sideOffset={8} collisionPadding={16} className="pattern-notifications-positioner">
        <Popover.Popup
          className={({ open: visible, transitionStatus }) => `t-dropdown pattern-notifications-popup ${visible && transitionStatus !== 'starting' ? 'is-open' : ''} ${!visible ? 'is-closing' : ''}`}
          data-origin="top-right"
          finalFocus={() => navigating.current ? false : true}
        >
          <Dropdown variant="Custom" size="L" role="presentation" className="pattern-notifications w-full">
            <header className="pattern-notifications-heading">
              <Popover.Title>Notificaciones</Popover.Title>
              <Badge label={allRead ? 'Al día' : '1 nueva'} variant={allRead ? 'Neutral' : 'Secondary'} isSoft />
              <Popover.Close render={<IconButton icon="X" size="S" variant="Tertiary" aria-label="Cerrar notificaciones" />} />
            </header>
            <Popover.Description className="pattern-notifications-description">Lo último en tu espacio de trabajo.</Popover.Description>
            <ul className="pattern-notifications-list">
              {notifications.map(item => <li key={item.id} data-unread={item.unread && !allRead || undefined}>
                <Avatar initials={item.initials} size="S" aria-hidden="true" />
                <div>
                  <h3>{item.title}{item.unread && !allRead && <span className="sr-only"> · Sin leer</span>}</h3>
                  <p>{item.description}</p>
                  <p className="pattern-notifications-time">{item.time}</p>
                </div>
              </li>)}
            </ul>
            <footer className="pattern-notifications-actions">
              <Button size="S" variant="Tertiary" label={allRead ? 'Todo leído' : 'Marcar como leídas'} disabled={allRead} onClick={() => setAllRead(true)} />
              <Button size="S" variant="Tertiary" label="Ver Dashboard" rightIcon="ArrowUpRight" onClick={() => {
                navigating.current = true;
                onOpenChange(false);
                onViewActivity();
              }} />
            </footer>
            <p className="sr-only" role="status">{allRead ? 'Todas las notificaciones están leídas.' : ''}</p>
          </Dropdown>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>;
}
