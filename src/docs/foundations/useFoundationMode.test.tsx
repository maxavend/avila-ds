// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useFoundationMode } from './useFoundationMode';

function Example() {
  const [mode, setMode] = useFoundationMode();
  return <><output data-testid="mode">{mode}</output><button onClick={() => setMode('base')}>Comparar Base</button></>;
}
function theme(brand: string, appearance: string) {
  document.documentElement.dataset.brand = brand;
  document.documentElement.dataset.appearance = appearance;
}
afterEach(() => { cleanup(); delete document.documentElement.dataset.brand; delete document.documentElement.dataset.appearance; });

describe('Foundation example themes', () => {
  it('inherits the current toolbar mode and follows subsequent changes', async () => {
    theme('base', 'dark');
    render(<Example />);
    expect(screen.getByTestId('mode').textContent).toBe('base-dark');
    theme('avila', 'dark');
    await waitFor(() => expect(screen.getByTestId('mode').textContent).toBe('avila-dark'));
    theme('avila', 'light');
    await waitFor(() => expect(screen.getByTestId('mode').textContent).toBe('avila'));
  });

  it('preserves an explicit comparison chosen within the example', async () => {
    theme('avila', 'light');
    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: 'Comparar Base' }));
    expect(screen.getByTestId('mode').textContent).toBe('base');
    theme('avila', 'dark');
    await waitFor(() => expect(screen.getByTestId('mode').textContent).toBe('base'));
  });
});
