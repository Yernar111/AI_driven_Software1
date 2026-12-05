# T6 — Testing, Security and Quality Improvement

## 1. Requirements Traceability Matrix

The Requirements Traceability Matrix connects every acceptance criterion defined in T1 with corresponding test cases and their execution results.

| Acceptance Criterion | Description | Test ID | Test Case | Result |
|---|---|---|---|---|
| AC-01 | Homepage displays personal introduction, navigation and language selector. | MT-01, AT-01 | Homepage content verification | Pass |
| AC-02 | Visitors can navigate between website sections. | MT-02, T5-06 | Navigation functionality | Pass |
| AC-03 | Visitors can switch between Kazakh, Russian and English. | MT-03, MT-04, T5-01–05 | Language switching and persistence | Pass |
| AC-04 | Education section displays KBTU, major and previous school. | TC-05 | Education information verification | Pass |
| AC-05 | Academic Portfolio displays completed subjects and achievements. | T5-07, TC-06 | Academic content verification | Pass |
| AC-06 | Hobbies section displays personal interests and activities. | TC-07 | Hobbies content verification | Pass |
| AC-07 | Skills and Projects sections display technical skills and project information. | T5-08, TC-08, TC-09 | Skills and project verification | Pass |
| AC-08 | Future Plans section presents academic and career goals. | TC-10 | Career roadmap verification | Pass |
| AC-09 | Contact section provides professional links and a privacy statement. | MT-07, TC-11 | Contact links and privacy verification | Pass |

**Testing Notes:**

- MT-01–MT-13 were manually executed by another person. All tests passed.
- T5-01–T5-12 were successfully completed during multilingual verification.
- Automated tests were executed successfully.
- Automated test results were reviewed using Vitest and Playwright.
- Acceptance criteria were verified using the corresponding manual and automated tests.

## 2. Additional Testing Results

The following additional test cases were executed:

| Test ID | Test Category | Test Description | Result |
|---|---|---|---|
| TC-01 | Functional | Verify homepage content. | Pass |
| TC-02 | Navigation | Navigate through all main sections. | Pass |
| TC-03 | Multilingual | Switch between all three languages. | Pass |
| TC-04 | Multilingual | Refresh the website after changing language. | Pass |
| TC-05 | Functional | Verify Education information. | Pass |
| TC-06 | Functional | Verify completed subjects and achievements. | Pass |
| TC-07 | Functional | Verify Hobbies and Activities. | Pass |
| TC-08 | Functional | Verify Technical Skills. | Pass |
| TC-09 | Functional | Verify project descriptions. | Pass |
| TC-10 | Functional | Verify Future Plans. | Pass |
| TC-11 | Links | Verify LinkedIn and GitHub links. | Pass |
| TC-12 | Responsive | Check the website on a mobile screen. | Pass |
| TC-13 | Responsive | Check desktop and tablet layouts. | Pass |
| TC-14 | Accessibility | Test keyboard navigation and visible focus indicators. | Pass |
| TC-15 | Accessibility | Test certificate viewer controls. | Pass |
| TC-16 | Compatibility | Test the website in different browsers. | Pass |
| TC-17 | Error Handling | Test behavior with an invalid saved language preference. | Pass |
| TC-18 | Privacy | Verify that no unnecessary personal data is collected. | Pass |
| TC-19 | Security | Inspect source files and repository for exposed secrets. | Pass |
| TC-20 | Automated | Run production build, lint, TypeScript and automated test suites. | Pass |
| TC-21 | Deployment | Verify the published website through HTTPS. | Pending — T8 |

### Additional Notes

**Form Validation — Not Applicable (no forms are implemented).**

The website does not include contact forms, registration forms or other user-input forms. Professional communication is provided through LinkedIn and GitHub.

Authentication testing is also not applicable because the website does not implement user authentication.

Deployment and HTTPS verification will be performed after the website is published in T8.