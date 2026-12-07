import { test as setup } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { env } from '../../utils/env';

const authFile = '.auth/standard_user.json';

// Log in once and save the session; UI tests reuse it via storageState (no repeated UI logins).
setup('authenticate as standard_user @smoke', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', env.uiPassword);
  await page.waitForURL(/inventory\.html/);
  await page.context().storageState({ path: authFile });
});
