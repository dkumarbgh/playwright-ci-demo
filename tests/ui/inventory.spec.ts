import { test, expect } from '../../fixtures/test-fixtures';

test.describe('Inventory', () => {
  test('shows 6 products @smoke', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('cart badge counts added items', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('sort price low to high', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  // TODO (Task 2 in README): sort high to low, using the same pattern as above.
  test.fixme('sort price high to low', async () => {});
});
