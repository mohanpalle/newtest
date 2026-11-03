import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When(
  'I add {string} to the cart',
  async function (this: CustomWorld, productName: string) {
    await this.inventoryPage.addProductToCart(productName);
  },
);

Then(
  'the cart badge should show {string}',
  async function (this: CustomWorld, count: string) {
    await expect(this.inventoryPage.shoppingCartBadge).toHaveText(count);
  },
);
