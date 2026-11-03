# Mohana Automation

Playwright + Cucumber BDD framework in TypeScript. Environments are Playwright **projects**: `dev`, `qa`, and `stage`. All three currently use [Sauce Demo](https://www.saucedemo.com/).

## Setup

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` if you want to override URLs or credentials.

## Run tests

| Command | Environment |
| --- | --- |
| `npm test` | QA (default) |
| `npm run test:dev` | Dev |
| `npm run test:qa` | QA |
| `npm run test:stage` | Stage |
| `npm run test:smoke` | QA, `@smoke` only |
| `npm run test:headed` | QA, headed browser |

After a run, open `reports/cucumber-report.html`. Failed scenarios also save a screenshot under `reports/`.

## Layout

```
features/          Gherkin scenarios
src/config/        ENV + Playwright project lookup
src/pages/         Page objects
src/steps/         Step definitions
src/support/       Cucumber World and hooks
playwright.config.ts   Dev / QA / Stage projects
```

Change `DEV_BASE_URL`, `QA_BASE_URL`, or `STAGE_BASE_URL` in `.env` when those environments diverge from Sauce Demo.
