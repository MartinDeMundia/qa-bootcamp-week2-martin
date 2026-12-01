# QA Bootcamp – Week 2 | Mugambi M. Mundia

Playwright UI and API automation tests for Practice Software Testing Toolshop.

## Prerequisites

- Node.js
- npm
- Git

## Setup and Running Tests

### 1. Install dependencies and Chromium

```bash
npm install
npx playwright install chromium
```

### 2. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

### 3. Run the complete test suite

```bash
npm test
```

## Test Coverage

The suite includes:

- Homepage title verification
- Product search
- Invalid login validation
- Page Object Model testing
- Cart creation and product addition through the API
- Nonexistent cart API validation (404)

## Project Structure

- `tests/` – Playwright test files
- `tests/pages/` – Page Object Model classes
- `playwright.config.ts` – Playwright configuration
- `.env.example` – Example environment configuration

## Test Reports

Playwright test results are generated in the test results directory.