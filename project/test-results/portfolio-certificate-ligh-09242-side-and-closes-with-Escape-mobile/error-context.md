# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: portfolio.spec.ts >> certificate lightbox >> opens a certificate, keeps focus inside and closes with Escape
- Location: tests/e2e/portfolio.spec.ts:99:3

# Error details

```
Error: browserType.launch: Executable doesn't exist at /root/.cache/ms-playwright/webkit-2388/pw_run.sh
╔════════════════════════════════════════════════════════════╗
║ Looks like Playwright was just installed or updated.       ║
║ Please run the following command to download new browsers: ║
║                                                            ║
║     npx playwright install                                 ║
║                                                            ║
║ <3 Playwright Team                                         ║
╚════════════════════════════════════════════════════════════╝
```