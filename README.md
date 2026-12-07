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

## Your tasks to complete (weekend, ~3 hours)

Do these yourself – each one is something you can talk about in an interview.

1. **Push and get a green run (30 min).** Create a public repo `playwright-ci-demo` on github.com/dkumarbgh, push this code, open the **Actions** tab and confirm both shards and the merge job pass. Download the `html-report` artifact and open it.
2. **Finish the sort test (15 min).** In `tests/ui/inventory.spec.ts`, replace the `test.fixme('sort price high to low')` with a real test (copy the low-to-high pattern, use `'hilo'`).
3. **Finish the PATCH test (20 min).** In `tests/api/booking.spec.ts`, replace the `test.fixme('partial update with PATCH')`: create a booking, `PATCH` only `firstname` with the token cookie, assert the new name and that `lastname` is unchanged, then delete it.
4. **Add a JSON row (10 min).** Add `problem_user` to `data/users.json` (it can log in). Run the login tests and see the new test appear with its own title.
5. **Add one CSV row (10 min).** Add a checkout scenario to `data/checkout.csv` (for example a postal code with letters, which the demo site accepts) and run it.
6. **Break it on purpose (20 min).** Change one locator to something wrong, push, and look at the failed run: download the trace, open it with `npx playwright show-trace`, and see exactly where it failed. Then fix it. This is your "how I debug a CI failure" story.
7. **Pin it and screenshot it (10 min).** Pin the repo on your GitHub profile and take a screenshot of a green Actions run for interviews.

Stretch (only if time): add Allure reporting, or a `@quarantine` tag that CI skips for known-flaky tests (with a note of the owner and fix-by date).
