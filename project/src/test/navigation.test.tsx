import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '@/App';

const sectionIds = ['home', 'education', 'portfolio', 'hobbies', 'skills', 'projects', 'roadmap', 'contact'];

describe('navigation anchors', () => {
  it('renders one anchor per section and every anchor resolves to an existing element', () => {
    const { container } = render(<App />);
    const anchors = [...container.querySelectorAll('a[href^="#"]')];
    for (const id of sectionIds) {
      const links = anchors.filter((anchor) => anchor.getAttribute('href') === `#${id}`);
      expect(links.length, `links to #${id}`).toBeGreaterThanOrEqual(1);
      expect(container.querySelector(`#${id}`), `section #${id}`).not.toBeNull();
    }
  });

  it('renders exactly one section per id', () => {
    const { container } = render(<App />);
    for (const id of sectionIds) {
      expect(container.querySelectorAll(`#${id}`)).toHaveLength(1);
    }
  });

  it('keeps the primary navigation limited to the eight section anchors', () => {
    render(<App />);
    const nav = screen.getByRole('navigation');
    const hrefs = [...nav.querySelectorAll('a')].map((anchor) => anchor.getAttribute('href'));
    expect(hrefs).toEqual(sectionIds.map((id) => `#${id}`));
  });
});
