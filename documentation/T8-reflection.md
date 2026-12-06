# Task 8 — Deployment Reflection

**Project:** Personal Portfolio Website  
**Live website:** https://24b031108.freedev.app/  
**Hosting:** InfinityFree  
**Release:** v1.0.0  
**Final commit:** cb0ec6fcb29ede13de46d27e60ce5104b45c723f  
**Launch date:** 6 December 2026

The project changed considerably between the initial prompt and the public launch. The first prompt established the main purpose of the website: to present my education, academic portfolio, interests, achievements, technical skills, projects and future plans in a professional way. It also defined important boundaries: the website had to support Kazakh, Russian and English, work on desktop and mobile devices, avoid exposing private information, and be deployable on the free InfinityFree hosting service. I chose a static, single-page architecture because the portfolio mainly presents information and does not require user accounts, a database or a server-side application.

The first generated version provided the visual and structural foundation, but it was not treated as a finished product. I refined it through additional prompts and reviews. The language content and terminology were improved, including localized university naming. The certificate and achievement images were made easier to inspect through a gallery and lightbox interaction. I also reviewed the generated project structure, documentation, dependencies and tests. Later improvements included strengthening the automated test setup, documenting how to run checks, removing an unused placeholder social-preview image, and hosting the fonts locally instead of relying on an external font import. These changes made the project more consistent, easier to maintain and better prepared for deployment.

Before launch, I built the production version and uploaded the generated website files to the domain's web root on InfinityFree. I confirmed that the public HTTPS address, https://24b031108.freedev.app/, opens in an incognito browser session, so access does not depend on being signed in to the hosting account. I then checked the deployed website rather than relying only on the local development version. The checks covered the Russian, Kazakh and English versions, language switching and persistence, section navigation, images and certificate viewing, external GitHub and LinkedIn links, and desktop and mobile layouts. The website does not contain a contact form, so form testing is not applicable to this implementation.

The project still has limitations. It is a static portfolio hosted on a free subdomain, so it does not provide backend functionality, a database, user authentication or a custom registered domain. Its availability and hosting features depend on the free hosting provider. The contact section uses professional external links rather than collecting visitors' personal information through a form. These choices are consistent with the project's scope and privacy goals, but they also define what the current version can and cannot do.

I archived the deployed version as GitHub Release v1.0.0 and linked it to the final source commit. The public website and repository therefore provide identifiable references to the launched version. As a next improvement, I would continue reviewing accessibility and performance on a wider range of devices and browsers, optimize the portfolio images where appropriate, and add a properly designed social-preview image. I would make and test these changes as a new release rather than modifying the archived v1.0.0 version.

This project helped me understand that AI-assisted development is not simply generating code from one prompt. The result required clear requirements, repeated context-rich instructions, independent testing, review of AI suggestions, corrections and a controlled release process. I remain responsible for the published content, design decisions, code quality and final deployment.
