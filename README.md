[![Playwright E2E Tests](https://github.com/thuyphancode/saucedemo-playwright-ts/actions/workflows/playwright.yml/badge.svg)](https://github.com/thuyphancode/saucedemo-playwright-ts/actions/workflows/playwright.yml)
# SauceDemo Playwright TypeScript Automation Framework

An end-to-end (E2E) test automation framework built with **Playwright** and **TypeScript** for [SauceDemo](https://www.saucedemo.com/), following **Page Object Model (POM)** architecture, custom fixtures, and JSON data-driven testing.

## Tech Stack
- **Test Framework:** Playwright Test
- **Language:** TypeScript (strict configuration)
- **Design Pattern:** Page Object Model (POM) + Custom Fixtures
- **Data-Driven Testing:** JSON datasets loaded via `node:fs` (`readFileSync` + `path.join`)
- **Code Quality:** ESLint (flat config) & Prettier
- **Reporting:** Playwright HTML Report & Traces

## Project Structure

```text
saucedemo-playwright-ts/
├── config/                  # Environment configuration & fail-fast validation
├── src/
│   ├── fixtures/            # Custom Playwright fixtures (base.fixture.ts)
│   ├── pages/               # Page Object Models (*.page.ts)
│   │   ├── login.page.ts
│   │   ├── inventory.page.ts
│   │   ├── cart.page.ts
│   │   └── checkout.page.ts
│   └── test-data/           # Type definitions & JSON test data (login.json, checkout.json)
├── tests/                   # E2E test specifications
│   ├── auth.spec.ts
│   ├── inventory.spec.ts
│   ├── cart-and-checkout.spec.ts
│   └── security.spec.ts
├── .env.example             # Sample environment variables
├── eslint.config.mjs        # ESLint configuration
├── playwright.config.ts     # Playwright runner configuration
└── tsconfig.json            # TypeScript compiler configuration
```

## Test Coverage (13 Test Cases / 17 Executions)

| Module | Test Cases | Tags | Description |
| :--- | :--- | :--- | :--- |
| **Authentication** | TC01–TC03 | `@smoke`, `@regression` | Valid login, locked-out user, and data-driven invalid credential checks |
| **Inventory & Sorting** | TC04–TC06 | `@smoke`, `@regression` | Sort by Name (A–Z, Z–A), sort by Price (low–high), add/remove items |
| **Cart & Checkout** | TC07–TC11 | `@smoke`, `@regression` | Cart persistence, item removal, data-driven checkout form validation, 8% tax & total calculation, complete E2E checkout |
| **Security & Session** | TC12–TC13 | `@smoke`, `@regression` | Logout session clearance and route protection on `/inventory.html` and `/cart.html` |

## Prerequisites
- **Node.js** (v18+ recommended)
- **npm**

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/thuyphancode/saucedemo-playwright-ts.git
   cd saucedemo-playwright-ts
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install chromium
   ```
4. Configure environment variables:
   ```bash
   cp .env.example .env
   ```

## Running Tests

```bash
# Run all tests (17 tests)
npx playwright test

# Run only smoke tests (5 tests)
npx playwright test --grep "@smoke"

# Run only regression tests
npx playwright test --grep "@regression"

# Run in UI Mode
npx playwright test --ui

# Run in headed mode (sequentially)
npx playwright test --headed --workers=1

# Open the last HTML report
npx playwright show-report
```

## Code Quality Checks

```bash
# Type-check TypeScript
npx tsc --noEmit

# Run ESLint
npm run lint
```