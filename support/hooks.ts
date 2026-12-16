import {Before, After, BeforeAll, AfterAll, setDefaultTimeout} from '@cucumber/cucumber';

import { chromium, type Browser } from '@playwright/test';
import type { PlaywrightWorld } from './custom-world';

let browser: Browser | undefined;

setDefaultTimeout(30000);

//Launches Chromium once per worker
BeforeAll(async function () {
    browser = await chromium.launch({
        headless: false
    });
});

//Creates a fresh browser context and page for each scenario
Before(async function (this: PlaywrightWorld) {
    if (!browser) {
        throw new Error('Browser is not initialized');
    }

    this.context = await browser.newContext();
    this.page = await this.context.newPage();
});

//Closes the scenario's browser context
After(async function (this: PlaywrightWorld) {
    await this.context?.close();
});

//Closes Chromium
AfterAll(async function () {
    await browser?.close();
});