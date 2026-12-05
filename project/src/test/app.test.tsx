import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '@/App';
import { translations, type Language } from '@/data/translations';

const STORAGE_KEY = 'yernar-language';
type User = ReturnType<typeof userEvent.setup>;

const titles: Record<Language, string> = {
  ru: translations.ru.metadata.title,
  kz: translations.kz.metadata.title,
  en: translations.en.metadata.title,
};

const descriptions: Record<Language, string> = {
  ru: translations.ru.metadata.description,
  kz: translations.kz.metadata.description,
  en: translations.en.metadata.description,
};

const headlines: Record<Language, string> = {
  ru: translations.ru.hero.headline,
  kz: translations.kz.hero.headline,
  en: translations.en.hero.headline,
};

// Accessible name of the switch button FOR a target language, phrased in the
// UI language currently displayed (the app labels buttons in the active copy).
function switchButtonName(target: Language, ui: Language): string {
  return `${translations[ui].ui.switchTo} ${translations[ui].ui.languageNames[target]}`;
}

async function switchTo(target: Language, ui: Language, user: User) {
  await user.click(screen.getByRole('button', { name: switchButtonName(target, ui) }));
}

const documentLang: Record<Language, string> = { ru: 'ru', kz: 'kk', en: 'en' };

describe('first visit defaults', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders Russian hero content when no preference is stored', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(headlines.ru);
  });

  it('shows the Russian language button as pressed and others as not pressed', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: switchButtonName('ru', 'ru') })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: switchButtonName('en', 'ru') })).toHaveAttribute('aria-pressed', 'false');
  });
});

describe('language switching', () => {
  it('updates hero copy, document lang, title and meta description for every language', async () => {
    const user = userEvent.setup();
    render(<App />);

    await switchTo('en', 'ru', user);
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(headlines.en);
    expect(document.documentElement.lang).toBe(documentLang.en);
    expect(document.title).toBe(titles.en);
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(descriptions.en);

    await switchTo('kz', 'en', user);
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(headlines.kz);
    expect(document.documentElement.lang).toBe(documentLang.kz);
    expect(document.title).toBe(titles.kz);
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(descriptions.kz);

    await switchTo('ru', 'kz', user);
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(headlines.ru);
    expect(document.documentElement.lang).toBe(documentLang.ru);
    expect(document.title).toBe(titles.ru);
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(descriptions.ru);
  });

  it('updates Open Graph and Twitter metadata on language change', async () => {
    const user = userEvent.setup();
    render(<App />);
    await switchTo('en', 'ru', user);
    await waitFor(() => {
      expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(titles.en);
      expect(document.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe(descriptions.en);
      expect(document.querySelector('meta[name="twitter:title"]')?.getAttribute('content')).toBe(titles.en);
      expect(document.querySelector('meta[name="twitter:description"]')?.getAttribute('content')).toBe(descriptions.en);
    });
  });
});

describe('language persistence', () => {
  it('stores the selected language and reads it back on a fresh render', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await switchTo('en', 'ru', user);
    await waitFor(() => expect(window.localStorage.getItem(STORAGE_KEY)).toBe('en'));
    unmount();

    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(headlines.en);
  });

  it('keeps switching functional when localStorage throws (quota/security errors)', async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('QuotaExceededError', 'QuotaExceededError');
    });
    try {
      render(<App />);
      await switchTo('en', 'ru', user);
      expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(headlines.en);
    } finally {
      setItemSpy.mockRestore();
    }
  });
});

describe('invalid stored preferences', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it.each(['xx', 'fr', '', 'null', '{"malicious":true}', 'RU'])('falls back to Russian for stored value %j', (stored) => {
    window.localStorage.setItem(STORAGE_KEY, stored);
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(headlines.ru);
  });
});

describe('navigation links', () => {
  it('renders eight nav anchors that each match an existing section id', () => {
    const { container } = render(<App />);
    const nav = screen.getByRole('navigation', { name: translations.ru.ui.primaryNavigation });
    const anchors = [...nav.querySelectorAll('a')];
    expect(anchors).toHaveLength(8);
    for (const anchor of anchors) {
      const target = container.querySelector(anchor.getAttribute('href') ?? '');
      expect(target, `missing section for ${anchor.getAttribute('href')}`).not.toBeNull();
    }
  });

  it('lists all eight section labels for the active language', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: translations.ru.ui.primaryNavigation });
    const labels = [...nav.querySelectorAll('a')].map((anchor) => anchor.textContent);
    expect(labels).toEqual([
      translations.ru.nav.home,
      translations.ru.nav.education,
      translations.ru.nav.portfolio,
      translations.ru.nav.hobbies,
      translations.ru.nav.skills,
      translations.ru.nav.projects,
      translations.ru.nav.roadmap,
      translations.ru.nav.contact,
    ]);
  });

  it('navigates to the skills section when its nav link is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);
    const nav = screen.getByRole('navigation', { name: translations.ru.ui.primaryNavigation });
    await user.click(nav.querySelectorAll('a')[4]);
    expect(window.location.hash).toBe('#skills');
  });
});

describe('projects section', () => {
  it('shows all three project cards with accessible headings', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: translations.ru.projectCopy.butterfly.title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: translations.ru.projectCopy.qwenFine.title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: translations.ru.projectCopy.qwenRag.title })).toBeInTheDocument();
  });

  it('keeps project headings stable when the language changes', async () => {
    const user = userEvent.setup();
    render(<App />);
    await switchTo('en', 'ru', user);
    expect(screen.getByRole('heading', { name: translations.en.projectCopy.qwenRag.title })).toBeInTheDocument();
    await switchTo('ru', 'en', user);
    expect(screen.getByRole('heading', { name: translations.ru.projectCopy.qwenRag.title })).toBeInTheDocument();
  });
});

describe('external profile links', () => {
  it('renders the LinkedIn and GitHub destinations with safe attributes', () => {
    render(<App />);
    const linkedin = screen.getAllByRole('link', { name: /LinkedIn/i })[0];
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/yernar-suinullayev');
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(linkedin).toHaveAttribute('rel', 'noreferrer');
    const githubRepo = screen.getByRole('link', { name: /Yernar111 \/ DL/ });
    expect(githubRepo).toHaveAttribute('href', 'https://github.com/Yernar111/DL');
  });
});

describe('certificate lightbox', () => {
  function certificateButtons() {
    return screen.getAllByRole('button', { name: new RegExp(translations.ru.ui.openCertificate) });
  }

  it('opens the viewer from a certificate thumbnail and closes it with the close button', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(certificateButtons()[0]);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByRole('button', { name: translations.ru.ui.closeViewer })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: translations.ru.ui.closeViewer }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('moves focus into the dialog, traps Tab and restores focus to the trigger on close', async () => {
    const user = userEvent.setup();
    render(<App />);
    const thumb = certificateButtons()[0];
    await user.click(thumb);

    const closeButton = screen.getByRole('button', { name: translations.ru.ui.closeViewer });
    await waitFor(() => expect(closeButton).toHaveFocus());

    await user.tab();
    expect(closeButton).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await waitFor(() => expect(thumb).toHaveFocus());
  });

  it('closes the dialog with Escape and with a click on the overlay outside the panel', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(certificateButtons()[1]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(certificateButtons()[2]);
    const dialog = screen.getByRole('dialog');
    // Click the overlay itself (the dialog element), not the inner panel.
    await user.click(dialog, { detail: 0, pointer: { coordinates: { x: 2, y: 2 } } } as never);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('image failure handling', () => {
  it('shows the localized fallback label when an image fails to load', async () => {
    render(<App />);
    const portrait = screen.getByAltText(translations.ru.hero.portraitAlt);
    portrait.dispatchEvent(new Event('error', { bubbles: false }));
    await waitFor(() => {
      expect(portrait).toHaveAttribute('hidden');
      expect(portrait.parentElement).toHaveClass('portrait-frame--fallback');
    });
    expect(screen.getAllByText(translations.ru.ui.imageUnavailable).length).toBeGreaterThan(0);
  });
});
