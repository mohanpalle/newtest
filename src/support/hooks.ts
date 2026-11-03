import { After, AfterAll, Before, BeforeAll, Status } from '@cucumber/cucumber';
import { Browser, chromium } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { getBaseUrl, getCurrentEnv, isHeaded } from '../config/env';
import { CustomWorld } from './world';

let browser: Browser;

BeforeAll(async function () {
  fs.mkdirSync('reports', { recursive: true });
  browser = await chromium.launch({ headless: !isHeaded() });
  console.log(`Running against ${getCurrentEnv()} → ${getBaseUrl()}`);
});

Before(async function (this: CustomWorld) {
  this.browser = browser;
  this.context = await this.browser.newContext({
    baseURL: getBaseUrl(),
    viewport: { width: 1280, height: 720 },
  });
  this.page = await this.context.newPage();
  this.initPages();
});

After(async function (this: CustomWorld, { result, pickle }) {
  if (result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, 'image/png');

    const fileName = `${pickle.name.replace(/[^\w]+/g, '_')}.png`;
    fs.writeFileSync(path.join('reports', fileName), screenshot);
  }

  await this.page?.close();
  await this.context?.close();
});

AfterAll(async function () {
  await browser?.close();
});
