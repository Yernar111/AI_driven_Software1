import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '@/App';

const expectedLinks = [
  { href: 'https://www.linkedin.com/in/yernar-suinullayev', count: 2 },
  { href: 'https://github.com/Yernar111/DL', count: 3 },
  { href: 'https://github.com/Yernar111/NLP1', count: 1 },
];

describe('external profile links', () => {
  it('renders the exact LinkedIn and GitHub destinations', () => {
    const { container } = render(<App />);
    for (const { href, count } of expectedLinks) {
      const links = [...container.querySelectorAll(`a[href="${href}"]`)];
      expect(links.length, href).toBe(count);
    }
  });

  it('opens every external link safely in a new tab with noreferrer', () => {
    const { container } = render(<App />);
    const external = [...container.querySelectorAll('a[target="_blank"]')];
    expect(external.length).toBeGreaterThanOrEqual(4);
    for (const anchor of external) {
      expect(anchor).toHaveAttribute('rel', 'noreferrer');
      expect(anchor.getAttribute('href')).toMatch(/^https:\/\//);
    }
  });

  it('exposes the LinkedIn and GitHub links with accessible names', () => {
    render(<App />);
    expect(screen.getAllByRole('link', { name: /LinkedIn/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /GitHub|Yernar111/i }).length).toBeGreaterThan(0);
  });
});
