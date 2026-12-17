// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionShowcase } from './MotionShowcase';

afterEach(cleanup);

describe('Motion learning examples', () => {
  it('presents one exercise at a time and preserves its state when switching examples', async () => {
    const user = userEvent.setup();
    render(<MotionShowcase />);
    expect(screen.getByRole('combobox', { name: 'País' })).toBeTruthy();
    expect(screen.queryByRole('checkbox')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Cambiar una selección' }));
    expect(screen.queryByRole('combobox')).toBeNull();
    const control = screen.getByRole('checkbox', { name: 'Recibir notificaciones' });
    await user.click(control);
    expect(screen.getByRole('status').textContent).toContain('activadas');
    await user.click(screen.getByRole('button', { name: 'Actualizar un dato' }));
    await user.click(screen.getByRole('button', { name: 'Añadir solicitud' }));
    expect(screen.getByLabelText('10')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Cambiar una selección' }));
    expect((screen.getByRole('checkbox') as HTMLInputElement).checked).toBe(true);
    expect(screen.getByText('Qué observar')).toBeTruthy();
  });

  it('replaces the shader image through the real Image loading lifecycle', async () => {
    const user = userEvent.setup();
    render(<MotionShowcase />);
    await user.click(screen.getByRole('button', { name: 'Revelar contenido' }));
    const original = screen.getByRole('img', { name: /composición central/ });
    const originalSource = original.getAttribute('src');
    expect(decodeURIComponent(originalSource!)).toContain('<linearGradient');
    fireEvent.load(original);
    await waitFor(() => expect(original.getAttribute('data-media-state')).toBe('loaded'));
    await user.click(screen.getByRole('button', { name: 'Cambiar imagen' }));
    const replacement = screen.getByRole('img', { name: /composición diagonal/ });
    expect(replacement.getAttribute('src')).not.toBe(originalSource);
    // The previous pixels stay mounted while their replacement is loading.
    expect(original.isConnected).toBe(true);
    expect(original.getAttribute('aria-hidden')).toBe('true');
    fireEvent.load(replacement);
    await waitFor(() => expect(replacement.getAttribute('data-media-state')).toBe('loaded'));
  });

  it('connects the animated tabs to their content and supports keyboard selection', async () => {
    const user = userEvent.setup();
    render(<MotionShowcase />);
    await user.click(screen.getByRole('button', { name: 'Mover el indicador' }));
    const tab = screen.getByRole('tab', { name: 'Resumen' });
    tab.focus();
    await user.keyboard('{ArrowRight}');
    const selected = screen.getByRole('tab', { name: 'Actividad' });
    const panel = screen.getByRole('tabpanel', { name: 'Actividad' });
    expect(selected.getAttribute('aria-selected')).toBe('true');
    expect(selected.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.getAttribute('aria-labelledby')).toBe(selected.id);
    expect(panel.textContent).toContain('últimos cambios');
  });

  it('demonstrates recoverable validation and a dismissible confirmation', async () => {
    const user = userEvent.setup();
    render(<MotionShowcase />);
    await user.click(screen.getByRole('button', { name: 'Mostrar una ayuda' }));
    await user.click(screen.getByRole('button', { name: 'Mostrar error' }));
    expect(screen.getByRole('textbox', { name: 'Nombre' }).getAttribute('aria-invalid')).toBe('true');
    await user.type(screen.getByRole('textbox', { name: 'Nombre' }), 'Samus');
    expect(screen.getByRole('textbox', { name: 'Nombre' }).getAttribute('aria-invalid')).not.toBe('true');
    await user.click(screen.getByRole('button', { name: 'Confirmar una acción' }));
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    expect((await screen.findByRole('status')).textContent).toContain('Cambios guardados');
    await user.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('status')).toBeNull());
  });
});
