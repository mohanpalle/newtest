import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { getCredentials } from '../config/env';
import { CustomWorld } from '../support/world';

Given('I am on the login page', async function (this: CustomWorld) {
  await this.loginPage.open();
});

When('I login as {string}', async function (this: CustomWorld, userType: string) {
  const credentials = getCredentials();
  const users: Record<string, string> = {
    standard_user: credentials.standardUser,
    locked_out_user: credentials.lockedOutUser,
  };

  const username = users[userType] ?? userType;
  await this.loginPage.login(username, credentials.password);
});

Then('I should see the products inventory', async function (this: CustomWorld) {
  expect(await this.inventoryPage.isLoaded()).toBe(true);
  await expect(this.inventoryPage.title).toHaveText('Products');
});

Then('I should see a locked out error', async function (this: CustomWorld) {
  await expect(this.loginPage.errorBanner).toBeVisible();
  expect(await this.loginPage.getErrorMessage()).toContain(
    'Sorry, this user has been locked out.',
  );
});
