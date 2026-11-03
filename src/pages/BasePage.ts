import { Page } from '@playwright/test';
import { getBaseUrl } from '../config/env';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path = '/'): Promise<void> {
    await this.page.goto(new URL(path, getBaseUrl()).toString());
  }
}
