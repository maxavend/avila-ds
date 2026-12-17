// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { FigmaLibrary, figmaCommunityUrl } from './FigmaLibrary';

afterEach(() => { cleanup(); vi.restoreAllMocks(); delete document.documentElement.dataset.brand; delete document.documentElement.dataset.appearance; });

it('keeps the Community publication accessible and follows the documentation theme in its navigable source preview', async () => {
  document.documentElement.dataset.brand = 'avila';
  document.documentElement.dataset.appearance = 'dark';
  // Use a local iframe document: verify the external URL wiring without a network request.
  const createElement = document.createElement.bind(document);
  vi.spyOn(document, 'createElement').mockImplementation((tagName, options) => {
    const element = createElement(tagName, options);
    if (tagName === 'iframe') element.setAttribute('srcdoc', '<!doctype html><html></html>');
    return element;
  });
  render(<FigmaLibrary />);
  expect(screen.getByRole('link', { name: 'Ver en Figma Community' }).getAttribute('href')).toBe(figmaCommunityUrl);
  const params = () => new URL(screen.getByTitle('Avila Design System en Figma').getAttribute('src')!).searchParams;
  expect(params().get('theme')).toBe('dark');
  expect(params().get('node-id')).toBe('0-1');
  expect(params().get('page-selector')).toBe('true');
  expect(params().get('viewport-controls')).toBe('true');
  document.documentElement.dataset.appearance = 'light';
  await waitFor(() => expect(params().get('theme')).toBe('light'));
  expect(screen.getByRole('link', { name: 'abrir el archivo en Figma' }).getAttribute('href')).toContain('/design/3IuxjCM3ArdXR09yEU3qul');
});
