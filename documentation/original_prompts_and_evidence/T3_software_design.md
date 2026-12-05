## Software Architecture

### Architecture Overview

The personal portfolio website will follow a single-page, client-side architecture. All main website sections will be displayed within one page, allowing visitors to navigate between sections without opening separate pages.

The architecture will consist of a presentation layer and static resources. No backend server or database will be required for the planned functionality.

### Component Structure

The website will contain reusable interface components, including the header, navigation menu, language switcher and footer. Its main content will be divided into separate sections: Home, Education, Academic Portfolio, Hobbies and Activities, Skills and Projects, Future Plans and Contact.

Content data, translation dictionaries and media assets will be maintained separately from the presentation structure where practical. This separation will make the website easier to update and maintain.

### Navigation Mechanism

Navigation will use anchor-based links connecting the navigation menu to the corresponding sections of the same page. Visitors will be able to access all main sections through the header navigation.

On mobile devices, the navigation menu will use a collapsible hamburger menu to provide a more convenient interface on smaller screens.

### Language-Switching Mechanism

The website will support Kazakh, Russian and English through separate translation dictionaries.

When a visitor selects a language, the interface and essential website content will update according to the selected translation. The selected language preference may be stored in browser localStorage so that it can be restored during a subsequent visit.

### Storage Approach

The website will use static content files for personal information, descriptions, translations and project details. Images will be stored as local website assets.

No database or backend storage will be required because the website does not include user registration, authentication or dynamic user-generated content.

The browser's localStorage may be used only to remember the visitor's language preference. No unnecessary personal information will be stored.

### External Integrations

The Contact section will provide links to the student's LinkedIn and GitHub profiles. The Skills and Projects section may also contain links to publicly accessible project repositories.

These platforms will be accessed externally, and the portfolio website will not store their account credentials.

## Design Decisions and Trade-offs

### DD-01: Single-Page Website Architecture

**Decision:** Use a single-page website with anchor-based navigation instead of a multi-page architecture.

**Advantages:**
- Simple and intuitive navigation.
- Easier maintenance of the website structure.
- Consistent user experience across all sections.

**Trade-offs:**
- The page may become relatively long as content grows.
- Visitors may need to scroll to explore all sections.

**Mitigation:** Use a clear navigation menu, section headings and appropriate spacing to make content easier to access.

### DD-02: Static Content Without a Backend or Database

**Decision:** Store website content and media assets as static files without implementing a backend or database.

**Advantages:**
- Reduced development complexity.
- No unnecessary collection or storage of visitor information.
- Compatibility with the planned static website architecture and free hosting approach.

**Trade-offs:**
- Content updates require modifying website files.
- Dynamic content management is not available.

**Mitigation:** Separate content from presentation and organize files consistently.

### DD-03: Translation Dictionaries and Local Language Preference

**Decision:** Maintain separate translation dictionaries for Kazakh, Russian and English, with the option to save the visitor's language preference in browser localStorage.

**Advantages:**
- Consistent language-switching behavior.
- Easier management of translations.
- The selected language can be restored during future visits.

**Trade-offs:**
- All three translations must be maintained and reviewed.
- Browser storage may be cleared or unavailable.

**Mitigation:** Provide a default language when no saved preference is available and manually review all translations.


### Reused Components and Licensing

| Component / Asset | Source | Ownership |
| --- | --- | --- |
| Personal Portrait | Original photograph	| Student |
| Certificate Photos | Original photographs | Student as photographer; issuing organization owns the original document design
| Award Photos | Original photographs | Student as photographer; issuing organization to be identified