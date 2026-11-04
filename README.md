# Mohana Automation

Playwright + Cucumber BDD framework in TypeScript. Environments are Playwright **projects**: `dev`, `qa`, and `stage`. All three currently use [Sauce Demo](https://www.saucedemo.com/).

## Setup

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` and set `STANDARD_USER`, `LOCKED_OUT_USER`, and `PASSWORD`. `.env` is not committed.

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

## CI

GitHub Actions runs the QA suite on every push to `main` or `master` and on every pull request (`.github/workflows/tests.yml`). The HTML report and failure screenshots are uploaded as the `cucumber-report-qa` artifact.

Run another environment from the Actions tab with **Run workflow**. You can choose `dev`, `qa`, or `stage`, and optionally pass a Cucumber tag such as `@smoke`.

Add these repository secrets before the workflow can log in: `STANDARD_USER`, `LOCKED_OUT_USER`, and `PASSWORD`. Optional URL secrets are `DEV_BASE_URL`, `QA_BASE_URL`, and `STAGE_BASE_URL`.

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
