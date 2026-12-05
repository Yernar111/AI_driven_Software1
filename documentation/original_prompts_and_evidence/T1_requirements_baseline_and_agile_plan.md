# T1 — Requirements Baseline and Agile Plan

## 1. Project Overview

The project involves designing and developing an original personal portfolio website using an AI-assisted vibe-coding workflow.

The website will present the student's educational background, academic achievements, personal interests, skills, projects and future career plans. It will serve as a professional online profile for recruiters and members of the IT community.

The website will support Kazakh, Russian and English languages and provide a responsive experience across desktop and mobile devices.

## 2. Target Audience

The primary target audience consists of:

- **IT Community:** Developers, IT professionals and other members of the technology community interested in the student's technical skills, projects and professional development.
- **Recruiters:** Recruitment specialists and potential employers interested in the student's educational background, skills, academic achievements and career ambitions.

## 3. User Goals

| ID    | User Goal                                                    |
| ----- | ------------------------------------------------------------ |
| UG-02 | Explore the student's educational background at KBTU.        |
| UG-03 | Review completed subjects and acquired skills.               |
| UG-04 | Discover personal interests, hobbies and achievements.       |
| UG-05 | Explore the student's projects and professional experience.  |
| UG-06 | Understand the student's future academic and career plans.   |
| UG-07 | Contact the student through available professional channels. |

## 4. Project Scope

### 4.1. In Scope

The project includes the following functionality:

| ID    | Feature                | Description                                                           |
| ----- | ---------------------- | --------------------------------------------------------------------- |
| PS-01 | Homepage               | A brief personal introduction and a language selector.                |
| PS-02 | Education              | Information about KBTU, the student's major and previous high school. |
| PS-03 | Academic Portfolio     | Completed subjects and academic achievements.                         |
| PS-04 | Hobbies and Activities | Personal interests, hobbies and extracurricular activities.           |
| PS-05 | Skills and Projects    | Technical skills, completed projects and relevant links.              |
| PS-06 | Future Plans           | Future academic and career goals.                                     |
| PS-07 | Contact Section        | Professional contact methods and a short privacy statement.           |
| PS-08 | Multilingual Support   | Kazakh, Russian and English language versions.                        |
| PS-09 | Responsive Interface   | Support for desktop, tablet and mobile screen sizes.                  |

### 4.2. Out of Scope

The following functionality will not be implemented:

| ID    | Exclusion                         | Reason                                                                                    |
| ----- | --------------------------------- | ----------------------------------------------------------------------------------------- |
| EX-01 | E-commerce functionality          | Online shopping and payment systems are unrelated to the purpose of a personal portfolio. |
| EX-02 | User registration and login       | Visitor accounts are unnecessary for the website's intended purpose.                      |
| EX-05 | Publication of personal documents | Personal documents will not be publicly accessible to protect privacy.                    |

## 5. Project Constraints

| ID   | Constraint         | Description                                                                                                            |
| ---- | ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| C-01 | Hosting Constraint | The website must be hosted using InfinityFree and its free subdomain.                                                  |
| C-02 | Budget Constraint  | Paid hosting and domain registration will not be purchased.                                                            |
| C-04 | Device Constraint  | The website must function on both desktop and mobile devices.                                                          |
| C-05 | Privacy Constraint | Private identifiers, home address, personal phone number, academic grades and private documents must not be published. |

**Additional mandatory course requirements:**

The website must support Kazakh, Russian and English. Its published information must be truthful, and the work must be original and completed individually.

## 6. Project Risks

| ID   | Risk                           | Potential Impact                                                                  | Mitigation Strategy                                                                    |
| ---- | ------------------------------ | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| R-02 | Translation Errors             | Incorrect or inconsistent translations may reduce the clarity of website content. | Review all three language versions manually and maintain consistent terminology.       |
| R-04 | Responsive Design Issues       | The website may display incorrectly on certain mobile devices or screen sizes.    | Test the website using different screen sizes and correct layout issues.               |
| R-05 | Broken Links or Missing Images | Visitors may encounter unavailable pages, resources or images.                    | Regularly check links and verify that all required assets load correctly.              |
| R-06 | Hosting Limitations            | Free hosting restrictions may affect website functionality or availability.       | Verify compatibility with InfinityFree and avoid unnecessary server-side dependencies. |

## 7. Functional Requirements

Functional requirements describe the main features and services that the personal portfolio website must provide.

| ID    | Functional Requirement | Description                                                                                                                                                                                               |
| ----- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-01 | Homepage               | The website shall provide a homepage containing a brief personal introduction, primary navigation and a visible language selector.                                                                        |
| FR-02 | Language Switching     | The website shall allow visitors to switch between Kazakh, Russian and English. All essential content and navigation labels shall be displayed in the selected language.                                  |
| FR-03 | Website Navigation     | The website shall provide clear navigation allowing visitors to access all main sections: Homepage, Education, Academic Portfolio, Hobbies and Activities, Skills and Projects, Future Plans and Contact. |
| FR-04 | Education Section      | The website shall display the student's educational background, including KBTU, current major and previous high school.                                                                                   |
| FR-05 | Academic Portfolio     | The website shall present selected completed subjects and relevant academic achievements with accurate descriptions.                                                                                      |
| FR-06 | Hobbies and Activities | The website shall provide information about the student's personal interests, hobbies and extracurricular activities.                                                                                     |
| FR-07 | Skills and Projects    | The website shall showcase the student's skills and completed projects, including descriptions and relevant external links when safe to publish.                                                          |
| FR-08 | Future Plans           | The website shall present the student's future academic and career goals.                                                                                                                                 |
| FR-09 | Contact Section        | The website shall provide at least one professional contact method or professional profile link and include a short privacy statement.                                                                    |

## 8. Non-Functional Requirements

Non-functional requirements describe the quality attributes and operational conditions that the website must satisfy.

| ID     | Non-Functional Requirement | Description                                                                                                                                                                                                                                 |
| ------ | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-01 | Responsiveness             | The website shall adapt to different screen sizes, including smartphones, tablets and desktop computers, without horizontal scrolling or broken layouts.                                                                                    |
| NFR-02 | Usability                  | The website shall provide intuitive navigation, readable content and a consistent interface. Visitors shall be able to access any main section within a maximum of two navigation actions.                                                  |
| NFR-03 | Accessibility              | The website shall support keyboard navigation, provide visible focus indicators, use semantic headings and include alternative text for meaningful images.                                                                                  |
| NFR-04 | Privacy                    | The website shall not publish private identifiers, home address, personal phone number, academic grades or private documents. Only information approved for public presentation shall be displayed.                                         |
| NFR-05 | Security                   | The deployed website shall use HTTPS. It shall not require visitor accounts or store unnecessary personal information. External links and website functionality shall be implemented without exposing sensitive information or credentials. |
| NFR-06 | Performance                | The homepage and its essential content should load within 3 seconds under normal broadband network conditions. Images and other resources shall be optimized to reduce loading time.                                                        |
| NFR-07 | Maintainability            | The website content, translations and presentation structure shall be organized so that information can be updated without unnecessarily modifying unrelated sections.                                                                      |
| NFR-08 | Language Consistency       | All essential content, navigation labels, buttons and page metadata shall be available in Kazakh, Russian and English. Translations shall be reviewed for accuracy and consistency.                                                         |

## 9. User Stories and Acceptance Criteria

### US-01: Homepage Introduction

**User Story:**

As a first-time visitor, I want to see a brief introduction on the homepage so that I can understand who the website belongs to.

**AC-01:**

- **Given:** A visitor opens the website.
- **When:** The homepage finishes loading.
- **Then:** The visitor can see a brief personal introduction, primary navigation and language selector.

### US-02: Website Navigation

**User Story:**

As a visitor, I want to navigate between the main website sections so that I can quickly find the information I need.

**AC-02:**

- **Given:** A visitor is on any main page.
- **When:** The visitor selects a section from the navigation menu.
- **Then:** The corresponding section or page opens correctly and the visitor can continue navigating the website.

### US-03: Language Switching

**User Story:**

As an international visitor, I want to select my preferred language so that I can understand the website content.

**AC-03:**

- **Given:** A visitor is browsing the website.
- **When:** The visitor selects Kazakh, Russian or English from the language selector.
- **Then:** All essential content and navigation labels are displayed in the selected language without untranslated or mixed-language sections.

### US-04: Education Information

**User Story:**

As a recruiter, I want to explore the student's educational background so that I can understand their academic history.

**AC-04:**

- **Given:** A visitor opens the Education section.
- **When:** The visitor views its content.
- **Then:** The section displays KBTU, the student's major and previous high school.

### US-05: Academic Portfolio

**User Story:**

As a recruiter or member of the IT community, I want to review completed subjects and academic achievements so that I can understand the student's educational experience.

**AC-05:**

- **Given:** A visitor opens the Academic Portfolio section.
- **When:** The visitor explores the listed academic information.
- **Then:** The visitor can see selected completed subjects and relevant academic achievements with accurate descriptions.

### US-06: Hobbies and Activities

**User Story:**

As a visitor, I want to learn about the student's hobbies and extracurricular activities so that I can understand their personal interests beyond academics.

**AC-06:**

- **Given:** A visitor opens the Hobbies and Activities section.
- **When:** The visitor explores its content.
- **Then:** The website displays information about the student's hobbies, interests and extracurricular activities.

### US-07: Skills and Projects

**User Story:**

As a recruiter or IT community member, I want to explore the student's skills and projects so that I can evaluate their practical abilities and experience.

**AC-07:**

- **Given:** A visitor opens the Skills and Projects section.
- **When:** The visitor explores the available information.
- **Then:** The website displays the student's skills, project descriptions and relevant publicly accessible links where available.

### US-08: Future Plans

**User Story:**

As a recruiter, I want to understand the student's future academic and career plans so that I can learn about their professional direction and ambitions.

**AC-08:**

- **Given:** A visitor opens the Future Plans section.
- **When:** The visitor reads its content.
- **Then:** The website presents the student's future academic and career goals.

### US-09: Contact Information

**User Story:**

As a recruiter or professional visitor, I want to find a way to contact the student so that I can establish professional communication.

**AC-09:**

- **Given:** A visitor opens the Contact section.
- **When:** The visitor views the available contact information.
- **Then:** The visitor can access at least one professional contact method or profile link and see a short privacy statement.

## 10. Prioritized Product Backlog

| ID    | Product Backlog Item                                                                                                                     | Priority | Related Requirements / Stories          | Iteration |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------- | --------- |
| PB-01 | Develop the homepage with a brief personal introduction, primary navigation and language selector.                                       | High     | FR-01, FR-03, US-01, US-02, US-03       | 1         |
| PB-02 | Develop the Education and Academic Portfolio sections with accurate academic information.                                                | High     | FR-04, FR-05, US-04, US-05              | 1         |
| PB-03 | Develop the Hobbies and Activities and Future Plans sections.                                                                            | Medium   | FR-06, FR-08, US-06, US-08              | 1         |
| PB-04 | Develop the Skills and Projects section with project descriptions and relevant professional links.                                       | High     | FR-07, US-07                            | 1         |
| PB-05 | Develop the Contact section with a professional contact method and privacy statement.                                                    | High     | FR-09, NFR-04, US-09                    | 1         |
| PB-06 | Implement a responsive layout and consistent navigation for desktop, tablet and mobile devices.                                          | High     | NFR-01, NFR-02                          | 1         |
| PB-07 | Complete and review all essential website content in Kazakh, Russian and English, including navigation labels and page metadata.         | High     | FR-02, NFR-08, US-03                    | 2         |
| PB-08 | Review website privacy and security, ensure safe handling of public information and enable HTTPS.                                        | High     | NFR-04, NFR-05                          | 2         |
| PB-09 | Improve website performance and maintainability by optimizing resources and organizing content and translations.                         | Medium   | NFR-06, NFR-07                          | 2         |
| PB-10 | Perform final integrated checks, correct identified issues and publish the website using InfinityFree free hosting and a free subdomain. | High     | FR-01–FR-09, NFR-01–NFR-08, US-01–US-09 | 2         |

**Priority Definitions:**

- High: Essential functionality and mandatory project requirements.
- Medium: Important functionality and quality improvements that can follow the initial implementation.
- Low: Optional enhancements that are not essential to the first release.

## 11. Agile Iteration Plan

The project will be organized into two main iterations. Each iteration will have a defined goal, selected backlog items and a review of completed work.

### Iteration 1 — Core Website Development

**Goal:** Build the initial functional version of the personal portfolio website with all main sections and basic responsive design.

**Selected Backlog Items:**

- PB-01: Homepage, navigation and language selector.
- PB-02: Education and Academic Portfolio.
- PB-03: Hobbies, Activities and Future Plans.
- PB-04: Skills and Projects.
- PB-05: Contact section.
- PB-06: Responsive layout.

**Expected Deliverables:**

1. A functional homepage with a personal introduction.
2. Working navigation between all main website sections.
3. Initial language selector functionality.
4. All planned personal and academic content sections.
5. A responsive interface suitable for desktop and mobile devices.
6. A professional contact method and privacy statement.

**Iteration Review:**

At the end of Iteration 1, the completed website sections will be reviewed against their corresponding functional requirements and user stories. Incomplete items and discovered issues will be recorded and moved into the next iteration where necessary.

### Iteration 2 — Quality Improvement and Final Release

**Goal:** Improve the initial version, complete multilingual support, address quality requirements and prepare the website for publication.

**Selected Backlog Items:**

- PB-07: Complete three-language content and review translations.
- PB-08: Privacy and security review.
- PB-09: Performance and maintainability improvements.
- PB-10: Final checks and publication on InfinityFree.

**Expected Deliverables:**

1. Complete Kazakh, Russian and English versions of all essential content.
2. Consistent terminology and correct language switching.
3. Improved accessibility and usability.
4. Privacy and security requirements addressed.
5. Optimized images and website resources.
6. Maintainable website structure.
7. A published website accessible through an HTTPS InfinityFree subdomain.

**Iteration Review:**

At the end of Iteration 2, all functional and non-functional requirements will be reviewed. Remaining issues will be documented, and the final version will be checked against the project requirements before release.

## 12. Agile Workflow

The following workflow will be used during both iterations:

| Stage           | Activity                                                                 | Expected Result                                    |
| --------------- | ------------------------------------------------------------------------ | -------------------------------------------------- |
| Sprint Planning | Select and prioritize backlog items for the iteration.                   | Defined iteration scope and goals.                 |
| Implementation  | Work on selected tasks using the AI-assisted development platform.       | Completed or partially completed backlog items.    |
| Progress Review | Compare the current result against requirements and acceptance criteria. | Identified completed tasks and issues.             |
| Sprint Review   | Review the iteration result against the planned objectives.              | Documented progress and improvement opportunities. |
| Retrospective   | Review what worked well and what should be improved.                     | Updated development approach and backlog.          |

Changes to the backlog will be documented whenever new requirements, defects or other findings affect the project scope or priorities.

## 13. Self-Review and Change Log

Since the complete assignment will be submitted to the instructor only once at the end, no interim teacher feedback or approval is assumed.

Instead, the project will use independent reviews after each iteration. Each review will compare the current result against the approved requirements, identify issues and record any resulting changes.

| Review             | Identified Issue                  | Changes Made      | Related IDs     | Status  |
| ------------------ | --------------------------------- | ----------------- | --------------- | ------- |
| Iteration 1 Review | To be recorded after self-review. | To be documented. | To be assigned. | Pending |
| Iteration 2 Review | To be recorded after self-review. | To be documented. | To be assigned. | Pending |

No review results or completed changes are claimed before the corresponding activities have actually taken place.

## 14. Definition of Done for T1

T1 will be considered complete when:

- Project overview, target audience and user goals are documented.
- Project scope, constraints, risks and exclusions are defined.
- At least 8 functional requirements are documented.
- At least 6 non-functional requirements are documented.
- At least 6 user stories include Given / When / Then acceptance criteria.
- Stable identifiers are assigned to all requirements, stories and acceptance criteria.
- A prioritized Product Backlog is prepared.
- At least two iterations are planned.
- A process for independent reviews and documenting changes is established.

**End of T1 — Requirements Baseline and Agile Plan**
