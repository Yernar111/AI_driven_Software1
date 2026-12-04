import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronRight,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Menu,
  Mountain,
  Network,
  Server,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { type Copy, type Language, translations } from '@/data/translations';

const portrait = '/images/photo_5228955166730563096_y.jpg';
const certificateIcpc = '/images/photo_5228955166730562816_y.jpg';
const certificateDataquest = '/images/photo_5228955166730562815_y.jpg';
const awardDataquest = '/images/photo_5228955166730562810_w.jpg';
const certificateOlympiad = '/images/photo_5228955166730562814_y.jpg';

const languageLabels: Record<Language, string> = { ru: 'RU', kz: 'KZ', en: 'EN' };
const documentLanguageCodes: Record<Language, string> = { ru: 'ru', kz: 'kk', en: 'en' };
const skills = {
  programming: ['Python', 'SQL', 'Git', 'FastAPI', 'REST API'],
  machineLearning: ['PyTorch', 'TensorFlow', 'Torchvision', 'Computer Vision'],
  generative: ['Hugging Face Ecosystem', 'PEFT/LoRA', 'RAG'],
  vector: ['Qdrant Vector Database'],
};
const projectTech = {
  butterfly: ['Python', 'PyTorch', 'Torchvision', 'ResNet18', 'FastAPI'],
  qwenFine: ['Python', 'Qwen2.5-0.5B-Instruct', 'PEFT', 'LoRA', 'SFT', 'FastAPI'],
  qwenRag: ['Python', 'Qwen2.5-0.5B-Instruct', 'Qdrant', 'RAG', 'FastAPI'],
};

type CertificateImage = { src: string; alt: string };

function isLanguage(value: string | null): value is Language {
  return value === 'ru' || value === 'kz' || value === 'en';
}

function readStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('yernar-language');
    return isLanguage(saved) ? saved : 'ru';
  } catch {
    return 'ru';
  }
}

function storeLanguage(language: Language): void {
  try {
    window.localStorage.setItem('yernar-language', language);
  } catch {
    // In-memory state still keeps language switching functional when storage is unavailable.
  }
}

function SectionIntro({ eyebrow, title, body, light = false }: { eyebrow: string; title: string; body: string; light?: boolean }) {
  return (
    <div className={`section-intro ${light ? 'section-intro--light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}

function TagList({ items }: { items: string[] }) {
  return <div className="tag-list">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>;
}

function App() {
  const [language, setLanguage] = useState<Language>(readStoredLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateImage | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const lastCertificateTriggerRef = useRef<HTMLButtonElement | null>(null);
  const copy: Copy = translations[language];
  const metadata = copy.metadata;

  useEffect(() => {
    storeLanguage(language);
    document.documentElement.lang = documentLanguageCodes[language];
  }, [language]);

  useEffect(() => {
    document.title = metadata.title;

    const metadataTags = [
      { selector: 'meta[name="description"]', content: metadata.description },
      { selector: 'meta[property="og:title"]', content: metadata.title },
      { selector: 'meta[property="og:description"]', content: metadata.description },
      { selector: 'meta[name="twitter:title"]', content: metadata.title },
      { selector: 'meta[name="twitter:description"]', content: metadata.description },
    ];

    metadataTags.forEach(({ selector, content }) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      if (element) element.content = content;
    });
  }, [metadata]);

  useEffect(() => {
    if (!selectedCertificate) return;

    const dialog = dialogRef.current;
    const closeButton = dialog?.querySelector<HTMLButtonElement>('.lightbox-close');
    closeButton?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedCertificate(null);
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;

      const focusableElements = Array.from(dialog.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter((element) => !element.hasAttribute('disabled') && !element.hasAttribute('hidden'));
      if (focusableElements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      lastCertificateTriggerRef.current?.focus();
    };
  }, [selectedCertificate]);

  const switchLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    setMenuOpen(false);
  };

  const navItems = [
    { href: '#home', label: copy.nav.home },
    { href: '#education', label: copy.nav.education },
    { href: '#portfolio', label: copy.nav.portfolio },
    { href: '#hobbies', label: copy.nav.hobbies },
    { href: '#skills', label: copy.nav.skills },
    { href: '#projects', label: copy.nav.projects },
    { href: '#roadmap', label: copy.nav.roadmap },
    { href: '#contact', label: copy.nav.contact },
  ];
  const certificateImages: CertificateImage[] = [certificateIcpc, certificateDataquest, awardDataquest, certificateOlympiad].map((src, index) => ({ src, alt: copy.portfolio.certificateAlt[index] }));

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label={`${copy.identity.name} — ${copy.ui.home}`}>
          <span className="brand-mark">SY</span>
          <span className="brand-name">{copy.identity.name}</span>
        </a>
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label={copy.ui.primaryNavigation}>
          {navItems.map((item) => <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switcher" aria-label={copy.ui.languageSelector}>
            {(Object.keys(languageLabels) as Language[]).map((code) => (
              <button type="button" className={language === code ? 'language-button language-button--active' : 'language-button'} key={code} onClick={() => switchLanguage(code)} aria-label={`${copy.ui.switchTo} ${copy.ui.languageNames[code]}`} aria-pressed={language === code}>{languageLabels[code]}</button>
            ))}
          </div>
          <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? copy.ui.closeMenu : copy.ui.openMenu} aria-expanded={menuOpen}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid page-width">
            <div className="hero-copy">
              <div className="status-line"><span className="status-dot" />{copy.hero.available}</div>
              <span className="eyebrow">{copy.hero.eyebrow}</span>
              <h1>{copy.hero.headline}</h1>
              <p className="hero-intro">{copy.hero.intro}</p>
              <div className="hero-actions">
                <a className="button button--primary" href="#projects">{copy.hero.primary}<ArrowUpRight size={17} /></a>
                <a className="text-link text-link--light" href="#education">{copy.hero.secondary}<ChevronRight size={17} /></a>
              </div>
              <div className="hero-meta"><span>{copy.hero.location}</span><span>© 2026</span></div>
            </div>
            <div className="hero-visual">
              <div className="portrait-frame">
                <img src={portrait} alt={copy.hero.portraitAlt} onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.parentElement?.classList.add('portrait-frame--fallback'); }} />
                <span className="image-fallback-label">{copy.ui.imageUnavailable}</span>
                <div className="portrait-caption"><span>01 / 07</span><span>{copy.hero.location}</span></div>
              </div>
              <div className="hero-orbit hero-orbit--one" />
              <div className="hero-orbit hero-orbit--two" />
              <div className="hero-note"><BrainCircuit size={17} /><span>Machine<br />Learning</span></div>
            </div>
          </div>
          <a className="scroll-cue" href="#education"><span>{copy.hero.scroll}</span><ArrowDown size={16} /></a>
        </section>

        <section className="section section--paper" id="education">
          <div className="page-width">
            <SectionIntro eyebrow={copy.education.eyebrow} title={copy.education.title} body={copy.education.body} />
            <div className="education-layout">
              <div className="education-card education-card--primary">
                <div className="card-icon"><GraduationCap size={22} /></div>
                <div><span className="card-kicker">{copy.education.current}</span><h3>{copy.education.degree}</h3><p>{copy.education.status}</p></div>
                <span className="card-year">{copy.identity.universityShort}</span>
              </div>
              <div className="education-card">
                <div className="card-icon card-icon--muted"><Sparkles size={20} /></div>
                <div><span className="card-kicker">{copy.education.previous}</span><h3>{copy.education.school}</h3></div>
                <span className="card-year">107</span>
              </div>
              <div className="direction-card"><span className="card-kicker">{copy.education.direction}</span><p>{copy.education.directionBody}</p><div className="direction-line" /></div>
            </div>
          </div>
        </section>

        <section className="section section--soft" id="portfolio">
          <div className="page-width">
            <SectionIntro eyebrow={copy.portfolio.eyebrow} title={copy.portfolio.title} body={copy.portfolio.body} />
            <div className="portfolio-layout">
              <div className="discipline-panel"><div className="panel-heading"><span className="index-label">A</span><h3>{copy.portfolio.disciplines}</h3></div><div className="discipline-grid">{copy.portfolio.disciplineList.map((discipline, index) => <div className="discipline-item" key={discipline}><span>0{index + 1}</span><p>{discipline}</p><Check size={15} /></div>)}</div></div>
              <div className="achievement-panel"><div className="panel-heading"><span className="index-label index-label--accent">B</span><div><h3>{copy.portfolio.achievements}</h3><p>{copy.portfolio.achievementNote}</p></div></div><div className="achievement-list"><div className="achievement-item"><Trophy size={19} /><span>{copy.achievements.icpc}</span></div><div className="achievement-item"><Trophy size={19} /><span>{copy.achievements.dataquest}</span></div><div className="achievement-item"><Trophy size={19} /><span>{copy.achievements.olympiad}</span></div></div></div>
            </div>
            <div className="certificate-strip" aria-label={copy.ui.achievementGallery}>
              {certificateImages.map((certificate) => <button className="certificate-thumb" type="button" key={certificate.src} onClick={(event) => { lastCertificateTriggerRef.current = event.currentTarget; setSelectedCertificate(certificate); }} aria-label={`${copy.ui.openCertificate}: ${certificate.alt}`}><img src={certificate.src} alt={certificate.alt} loading="lazy" onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.parentElement?.classList.add('certificate-thumb--fallback'); }} /><span className="image-fallback-label">{copy.ui.imageUnavailable}</span></button>)}
            </div>
          </div>
        </section>

        <section className="section section--ink" id="hobbies">
          <div className="page-width"><SectionIntro eyebrow={copy.hobbies.eyebrow} title={copy.hobbies.title} body={copy.hobbies.body} light /><div className="hobby-grid"><article className="hobby-card hobby-card--large"><div className="hobby-card-top"><Mountain size={25} /><span>01</span></div><h3>{copy.hobbies.hiking}</h3><p>{copy.hobbies.hikingBody}</p><div className="hobby-decoration hobby-decoration--mountain" /></article><article className="hobby-card"><div className="hobby-card-top"><Code2 size={24} /><span>02</span></div><h3>{copy.hobbies.problems}</h3><p>{copy.hobbies.problemsBody}</p></article><article className="hobby-card hobby-card--accent"><div className="hobby-card-top"><Network size={24} /><span>03</span></div><h3>{copy.hobbies.ai}</h3><p>{copy.hobbies.aiBody}</p></article></div></div>
        </section>

        <section className="section section--paper" id="skills">
          <div className="page-width"><SectionIntro eyebrow={copy.skills.eyebrow} title={copy.skills.title} body={copy.skills.body} /><div className="skills-grid"><article className="skill-group"><div className="skill-icon"><Code2 size={21} /></div><h3>{copy.skills.programming}</h3><TagList items={skills.programming} /></article><article className="skill-group"><div className="skill-icon"><BrainCircuit size={21} /></div><h3>{copy.skills.ml}</h3><TagList items={skills.machineLearning} /></article><article className="skill-group"><div className="skill-icon"><Sparkles size={21} /></div><h3>{copy.skills.genai}</h3><TagList items={skills.generative} /></article><article className="skill-group"><div className="skill-icon"><Database size={21} /></div><h3>{copy.skills.vector}</h3><TagList items={skills.vector} /></article></div></div>
        </section>

        <section className="section section--soft projects-section" id="projects">
          <div className="page-width"><SectionIntro eyebrow={copy.projects.eyebrow} title={copy.projects.title} body={copy.projects.body} /><div className="project-list">
            <article className="project-card project-card--featured"><div className="project-number">01</div><div className="project-content"><div className="project-heading"><span className="project-category">{copy.projects.categories.vision}</span><h3>{copy.projectCopy.butterfly.title}</h3></div><p className="project-overview">{copy.projectCopy.butterfly.overview}</p><div className="project-details"><div><span>{copy.projects.objective}</span><p>{copy.projectCopy.butterfly.objective}</p></div><div><span>{copy.projects.approach}</span><p>{copy.projectCopy.butterfly.approach}</p></div></div><div className="project-implementation"><span>{copy.projects.implementation}</span><ul>{copy.projectCopy.butterfly.implementation.map((item) => <li key={item}>{item}</li>)}</ul></div><TagList items={projectTech.butterfly} /></div><div className="project-side-art"><div className="neural-art"><span /><span /><span /><span /><span /></div><span className="art-label">VISION</span></div></article>
            <article className="project-card"><div className="project-number">02</div><div className="project-content"><div className="project-heading"><span className="project-category">{copy.projects.categories.llm}</span><h3>{copy.projectCopy.qwenFine.title}</h3></div><p className="project-overview">{copy.projectCopy.qwenFine.overview}</p><div className="project-details"><div><span>{copy.projects.objective}</span><p>{copy.projectCopy.qwenFine.objective}</p></div><div><span>{copy.projects.approach}</span><p>{copy.projectCopy.qwenFine.approach}</p></div></div><div className="project-implementation"><span>{copy.projects.implementation}</span><ul>{copy.projectCopy.qwenFine.implementation.map((item) => <li key={item}>{item}</li>)}</ul></div><TagList items={projectTech.qwenFine} /></div><div className="project-side-art project-side-art--warm"><div className="model-glyph">Q</div><span className="art-label">LLM</span></div></article>
            <article className="project-card"><div className="project-number">03</div><div className="project-content"><div className="project-heading"><span className="project-category">{copy.projects.categories.rag}</span><h3>{copy.projectCopy.qwenRag.title}</h3></div><p className="project-overview">{copy.projectCopy.qwenRag.overview}</p><div className="project-details"><div><span>{copy.projects.objective}</span><p>{copy.projectCopy.qwenRag.objective}</p></div><div><span>{copy.projects.approach}</span><p>{copy.projectCopy.qwenRag.approach}</p></div></div><div className="project-implementation"><span>{copy.projects.implementation}</span><ul>{copy.projectCopy.qwenRag.implementation.map((item) => <li key={item}>{item}</li>)}</ul></div><TagList items={projectTech.qwenRag} /></div><div className="project-side-art project-side-art--green"><div className="rag-glyph"><Server size={42} /></div><span className="art-label">RAG</span></div></article>
          </div><div className="github-area"><div><span className="eyebrow">{copy.labels.repositories}</span><h3>{copy.projects.githubArea}</h3><p>{copy.projects.githubBody}</p></div><div className="github-links"><a href="https://github.com/Yernar111/DL" target="_blank" rel="noreferrer"><Github size={20} /><span>Yernar111 / DL</span><ExternalLink size={15} /></a><a href="https://github.com/Yernar111/NLP1" target="_blank" rel="noreferrer"><Github size={20} /><span>Yernar111 / NLP1</span><ExternalLink size={15} /></a></div></div></div>
        </section>

        <section className="section section--paper" id="roadmap">
          <div className="page-width"><SectionIntro eyebrow={copy.roadmap.eyebrow} title={copy.roadmap.title} body={copy.roadmap.body} /><div className="roadmap-layout"><div className="roadmap-note"><span className="note-symbol">↗</span><p>{copy.roadmap.note}</p></div><div className="timeline">{copy.roadmap.steps.map((step, index) => <div className="timeline-item" key={step.title}><div className="timeline-marker">0{index + 1}</div><div><h3>{step.title}</h3><p>{step.body}</p></div></div>)}</div></div></div>
        </section>

        <section className="contact-section" id="contact"><div className="page-width"><div className="contact-grid"><SectionIntro eyebrow={copy.contact.eyebrow} title={copy.contact.title} body={copy.contact.body} light /><div className="contact-links"><a className="contact-link" href="https://www.linkedin.com/in/yernar-suinullayev" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={21} /></span><span><small>{copy.contact.linkedin}</small>yernar-suinullayev</span><ArrowUpRight size={18} /></a><a className="contact-link" href="https://github.com/Yernar111/DL" target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={21} /></span><span><small>{copy.contact.github}</small>Yernar111</span><ArrowUpRight size={18} /></a></div></div><div className="privacy-note"><span>{copy.contact.privacyTitle}</span><p>{copy.contact.privacy}</p></div></div></section>
      </main>

      {selectedCertificate && <div className="lightbox" ref={dialogRef} role="dialog" aria-modal="true" aria-label={selectedCertificate.alt} tabIndex={-1} onClick={() => setSelectedCertificate(null)}><div className="lightbox-panel" onClick={(event) => event.stopPropagation()}><button className="lightbox-close" type="button" onClick={() => setSelectedCertificate(null)} aria-label={copy.ui.closeViewer}><X size={22} /></button><img src={selectedCertificate.src} alt={selectedCertificate.alt} onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.parentElement?.classList.add('lightbox-panel--fallback'); }} /><span className="image-fallback-label">{copy.ui.imageUnavailable}</span></div></div>}

      <footer className="site-footer"><div className="page-width footer-inner"><a className="brand brand--footer" href="#home"><span className="brand-mark">SY</span><span className="brand-name">{copy.identity.name}</span></a><p>{copy.footer.line}</p><div className="footer-right"><span>{copy.footer.rights}</span><a href="https://www.linkedin.com/in/yernar-suinullayev" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="https://github.com/Yernar111/DL" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a></div></div></footer>
    </div>
  );
}

export default App;
