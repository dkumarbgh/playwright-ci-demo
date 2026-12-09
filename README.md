# playwright-ci-demo

A Playwright + TypeScript test framework against two public practice systems:

- **UI:** [Sauce Demo](https://www.saucedemo.com) (login, inventory, cart, checkout)
- **API:** [Restful-booker](https://restful-booker.herokuapp.com) (auth token, full CRUD, negative cases)

Built by Deepak Kumar Basappa to show how I structure automation: page objects, custom fixtures, data-driven tests, auth reuse, API tests and CI with sharding.

## What's inside

| Area | How |
|---|---|
| Page Object Model | `pages/` – locators and actions only; specs describe behaviour |
| Custom fixtures | `fixtures/test-fixtures.ts` – page objects + an API auth token injected into tests |
| Auth reuse | `tests/setup/auth.setup.ts` logs in once and saves `storageState`; UI tests reuse it |
| Data-driven (JSON) | `data/users.json` → one login test per user role, incl. negative cases |
| Data-driven (CSV) | `data/checkout.csv` → checkout validation scenarios (CSV values are strings) |
| Config & secrets | `.env` (local, git-ignored) or CI secrets → `utils/env.ts` |
| API testing | `tests/api/` – create, read, update, delete, plus 403 without a token; cleans up its own data |
| Tags | `@smoke` for the fast gate; everything else is regression |
| Reliability | web-first assertions, no fixed sleeps, at most 1 retry in CI, trace/screenshot/video on failure |
| CI | GitHub Actions: push, PR, nightly; 2 shards; merged HTML report + JUnit as artifacts |
| Also | `Dockerfile` (official Playwright image) and `Jenkinsfile` (smoke first, then regression) |

## Run it

```bash
npm ci
npx playwright install chromium
cp .env.example .env        # optional – defaults are the public demo credentials
npm test                    # everything
npm run test:smoke          # fast gate only
npm run test:api            # API only
npm run report              # open the HTML report
```

## Project structure

```
pages/            LoginPage, InventoryPage, CheckoutPage
fixtures/         custom test fixtures
data/             users.json, checkout.csv
utils/            env loader, CSV reader
tests/setup/      login once, save session
tests/ui/         login (JSON), checkout (CSV), inventory
tests/api/        restful-booker CRUD + negative tests
.github/workflows GitHub Actions pipeline
```

---

