# Playwright Practice 1

Skills UP courses - Migrated from Selenium IDE to Playwright

## About

This project has been migrated from Selenium WebDriver (Java) to Playwright (TypeScript). The migration provides modern test automation capabilities with better performance, reliability, and developer experience.

## Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests in headed mode (see browser):
```bash
npm run test:headed
```

Run tests in UI mode (interactive):
```bash
npm run test:ui
```

Debug tests:
```bash
npm run test:debug
```

View test report:
```bash
npm run report
```

## Test Structure

- `tests/` - Test files (*.spec.ts)
- `playwright.config.ts` - Playwright configuration
- `tsconfig.json` - TypeScript configuration

## What Changed from Selenium

- **Language**: Java → TypeScript
- **Framework**: Selenium WebDriver → Playwright
- **Test Runner**: JUnit → Playwright Test Runner
- **Assertions**: JUnit Assert → Playwright Expect
- **Browser Management**: Manual WebDriver → Auto-managed browsers
- **Waiting Strategy**: Implicit waits → Auto-waiting for elements

## Original Selenium Test

The original Java/Selenium test has been preserved in `src/Test.java` for reference.
