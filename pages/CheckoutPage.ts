import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.error = page.locator('[data-test="error"]');
  }

  async startFromCart() {
    await this.page.locator('[data-test="checkout"]').click();
  }

  async fillInfo(first: string, last: string, postal: string) {
    if (first) await this.firstName.fill(first);
    if (last) await this.lastName.fill(last);
    if (postal) await this.postalCode.fill(postal);
    await this.page.locator('[data-test="continue"]').click();
  }

  async finish() {
    await this.page.locator('[data-test="finish"]').click();
  }

  async expectOrderComplete() {
    await expect(this.page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  }
}
