# Selenium_IDE_Practice1

**Migrated to Playwright** 🎭

This repository has been migrated from Java Selenium WebDriver to Playwright with TypeScript.

## About

Skills UP courses - Starting work with GIT.

This project contains automated tests for web applications, originally written with Selenium WebDriver (Java) and now migrated to Playwright (TypeScript).

## Test Description

The test performs the following actions:
1. Navigates to Google
2. Searches for "wiki"
3. Clicks on the Wikipedia link
4. Searches for "тестирование" (testing in Russian) on Wikipedia
5. Verifies the search results

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

## Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd Selenium_IDE_Practice1
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install --with-deps
```

## Running Tests

Run all tests (headless mode):
```bash
npm test
```

Run tests in headed mode (see the browser):
```bash
npm run test:headed
```

Run tests in UI mode (interactive mode):
```bash
npm run test:ui
```

Run tests in debug mode:
```bash
npm run test:debug
```

Run tests in specific browser:
```bash
npm run test:firefox
npm run test:chromium
npm run test:webkit
```

View test report:
```bash
npm run report
```

## Project Structure

```
.
├── tests/               # Test files
│   └── wiki.spec.ts    # Wiki search test
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Node.js dependencies and scripts
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Legacy Files

The original Java Selenium files are kept in the repository for reference:
- `src/Test.java` - Original Java Selenium test
- `untitled1.iml` - IntelliJ IDEA module file

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)

## Migration Notes

This project was migrated from:
- **From:** Java + Selenium WebDriver + JUnit + Firefox Driver
- **To:** TypeScript + Playwright + Multi-browser support (Firefox, Chromium, WebKit)

### Key Improvements

1. **Multi-browser support**: Tests now run on Firefox, Chromium, and WebKit
2. **Modern syntax**: Using async/await instead of implicit waits
3. **Better selectors**: Using Playwright's auto-waiting and retry-ability
4. **Built-in test runner**: No need for external test frameworks
5. **Better reporting**: HTML reports with screenshots and traces
6. **TypeScript**: Type safety and better IDE support
