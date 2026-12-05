import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

const metaDefaults: Array<[string, string]> = [
  ['meta[name="description"]', 'Персональное портфолио Суйнуллаева Ернара, студента КБТУ по специальности «Вычислительная техника и программное обеспечение». Проекты и интересы в области Machine Learning, Deep Learning и AI Engineering.'],
  ['meta[property="og:title"]', 'Суйнуллаев Ернар — портфолио AI / ML'],
  ['meta[property="og:description"]', 'Персональное портфолио Суйнуллаева Ернара, студента КБТУ по специальности «Вычислительная техника и программное обеспечение». Проекты и интересы в области Machine Learning, Deep Learning и AI Engineering.'],
  ['meta[name="twitter:title"]', 'Суйнуллаев Ернар — портфолио AI / ML'],
  ['meta[name="twitter:description"]', 'Персональное портфолио Суйнуллаева Ернара, студента КБТУ по специальности «Вычислительная техника и программное обеспечение». Проекты и интересы в области Machine Learning, Deep Learning и AI Engineering.'],
];

function ensureMetaFixture(selector: string, content: string): void {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    if (selector.includes('property=')) {
      element.setAttribute('property', selector.replace('meta[property="', '').replace('"]', ''));
    } else {
      element.setAttribute('name', selector.replace('meta[name="', '').replace('"]', ''));
    }
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

beforeEach(() => {
  for (const [selector, content] of metaDefaults) {
    ensureMetaFixture(selector, content);
  }
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.localStorage.clear();
  document.title = '';
  document.documentElement.lang = '';
  for (const [selector, content] of metaDefaults) {
    ensureMetaFixture(selector, content);
  }
});
