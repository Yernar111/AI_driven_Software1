import { describe, expect, it } from 'vitest';
import { type Copy, translations } from '@/data/translations';

const languages = ['ru', 'kz', 'en'] as const;
const languageNames: Record<(typeof languages)[number], string> = {
  ru: 'Russian',
  kz: 'Kazakh',
  en: 'English',
};

function getStructureKeys(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => getStructureKeys(item, `${prefix}[${index}]`));
  }
  if (value !== null && typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .flatMap((key) => getStructureKeys((value as Record<string, unknown>)[key], `${prefix}.${key}`));
  }
  return [prefix];
}

function isCopyShape(value: unknown): value is Copy {
  return value !== null && typeof value === 'object';
}

describe('translation dictionary consistency', () => {
  it('exposes exactly ru, kz and en dictionaries', () => {
    expect(Object.keys(translations).sort()).toEqual(['en', 'kz', 'ru']);
  });

  it('has identical structural keys across all languages', () => {
    const ruKeys = getStructureKeys(translations.ru);
    for (const language of ['kz', 'en'] as const) {
      expect(getStructureKeys(translations[language]), language).toEqual(ruKeys);
    }
  });

  it('has no empty strings anywhere', () => {
    for (const language of languages) {
      const dictionary = translations[language];
      if (!isCopyShape(dictionary)) throw new Error('dictionary is not an object');
      const walk = (value: unknown, path: string): void => {
        if (typeof value === 'string') {
          expect(value.length, `${language}${path}`).toBeGreaterThan(0);
        } else if (Array.isArray(value)) {
          value.forEach((item, index) => walk(item, `${path}[${index}]`));
        } else if (value !== null && typeof value === 'object') {
          Object.entries(value as Record<string, unknown>).forEach(([key, item]) => walk(item, `${path}.${key}`));
        }
      };
      walk(dictionary, '');
    }
  });

  it('keeps seven disciplines, four certificate alt texts and five roadmap steps in every language', () => {
    for (const language of languages) {
      const copy = translations[language];
      expect(copy.portfolio.disciplineList).toHaveLength(7);
      expect(copy.portfolio.certificateAlt).toHaveLength(4);
      expect(copy.roadmap.steps).toHaveLength(5);
      expect(copy.projectCopy.butterfly.implementation.length).toBeGreaterThan(0);
      expect(copy.projectCopy.qwenFine.implementation.length).toBeGreaterThan(0);
      expect(copy.projectCopy.qwenRag.implementation.length).toBeGreaterThan(0);
    }
  });

  it('keeps project titles identical across languages (official identifiers stay in English)', () => {
    for (const language of ['kz', 'en'] as const) {
      expect(translations[language].projectCopy.butterfly.title).toBe(translations.ru.projectCopy.butterfly.title);
      expect(translations[language].projectCopy.qwenFine.title).toBe(translations.ru.projectCopy.qwenFine.title);
      expect(translations[language].projectCopy.qwenRag.title).toBe(translations.ru.projectCopy.qwenRag.title);
    }
  });
});

describe('university names and abbreviations', () => {
  it('uses the correct full name and abbreviation per language', () => {
    expect(translations.ru.identity.universityFull).toBe('Казахстанско-Британский Технический Университет');
    expect(translations.ru.identity.universityShort).toBe('КБТУ');
    expect(translations.kz.identity.universityFull).toBe('Қазақ-Британ Техникалық Университеты');
    expect(translations.kz.identity.universityShort).toBe('ҚБТУ');
    expect(translations.en.identity.universityFull).toBe('Kazakh-British Technical University');
    expect(translations.en.identity.universityShort).toBe('KBTU');
  });

  it('uses the localized university abbreviation inside the education status text', () => {
    for (const language of languages) {
      const copy = translations[language];
      expect(copy.education.status).toContain(copy.identity.universityShort);
    }
  });

  it('uses the full university name in the education degree line', () => {
    for (const language of languages) {
      expect(translations[language].education.degree).toContain(translations[language].identity.universityFull);
    }
  });
});

describe('per-language metadata', () => {
  it('provides distinct localized titles and descriptions', () => {
    expect(translations.ru.metadata.title).toBe('Суйнуллаев Ернар — портфолио AI / ML');
    expect(translations.en.metadata.title).toBe('Suinullayev Yernar — AI / ML Portfolio');
    expect(translations.kz.metadata.title).toBe('Суйнуллаев Ернар — AI / ML портфолиосы');
    for (const language of languages) {
      expect(translations[language].metadata.description.length).toBeGreaterThan(0);
    }
  });
});

describe('navigation labels', () => {
  it('exposes all eight section labels in every language', () => {
    const sections = ['home', 'education', 'portfolio', 'hobbies', 'skills', 'projects', 'roadmap', 'contact'] as const;
    for (const language of languages) {
      for (const section of sections) {
        expect(translations[language].nav[section].length, `${language}.${section}`).toBeGreaterThan(0);
      }
    }
  });

  it('exposes language switcher labels naming all three languages', () => {
    for (const language of languages) {
      expect(translations[language].ui.languageNames).toEqual({
        ru: expect.any(String),
        kz: expect.any(String),
        en: expect.any(String),
      });
      expect(translations[language].ui.switchTo.length).toBeGreaterThan(0);
      expect(languageNames[language].length).toBeGreaterThan(0);
    }
  });
});
