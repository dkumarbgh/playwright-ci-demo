import { test, expect } from '../../fixtures/test-fixtures';
import users from '../../data/users.json';
import { env } from '../../utils/env';

// Login tests must start logged OUT, so clear the saved session for this file.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login - data-driven from JSON', () => {
  for (const user of users) {
    // Unique title per row (duplicate titles fail in Playwright).
    test(`login as ${user.role} @smoke`, async ({ loginPage, inventoryPage }) => {
      await loginPage.goto();
      await loginPage.login(user.username, env.uiPassword);

      if (user.canLogin) {
        await inventoryPage.expectLoaded();
      } else {
        await loginPage.expectError(user.error!);
      }
    });
  }
});
