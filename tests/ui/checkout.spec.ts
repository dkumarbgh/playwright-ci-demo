import { test } from '../../fixtures/test-fixtures';
import { expect } from '@playwright/test';
import { readCsv } from '../../utils/csv';

type CheckoutRow = {
  scenario: string;
  firstName: string;
  lastName: string;
  postalCode: string;
  expectedError: string;
};

const rows = readCsv<CheckoutRow>('checkout.csv');

// Uses the saved standard_user session from auth.setup.ts (see playwright.config.ts).
test.describe('Checkout - data-driven from CSV', () => {
  for (const row of rows) {
    test(`checkout: ${row.scenario}`, async ({ inventoryPage, checkoutPage }) => {
      await inventoryPage.goto();
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await checkoutPage.startFromCart();
      await checkoutPage.fillInfo(row.firstName, row.lastName, row.postalCode);

      if (row.expectedError) {
        await expect(checkoutPage.error).toHaveText(row.expectedError);
      } else {
        await checkoutPage.finish();
        await checkoutPage.expectOrderComplete();
      }
    });
  }
});
