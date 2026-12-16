import { Given } from '@cucumber/cucumber';

import { HerokuPage } from '../../pages/heroku.page';

import type { PlaywrightWorld } from '../../support/custom-world';

import { sites } from '../../config/runtime-config';

Given(
    'I am on the Heroku checkbox page',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.openCheckboxPage();
    }
);

Given(
    'I am on the Heroku JavaScript alerts page',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.openJavaScriptAlertsPage();
    }
);

Given(
    'I open dynamic loading example {int}',
    async function (this: PlaywrightWorld, example: number) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.openDynamicLoadingExample(example);
    }
);

Given(
    'I open the Example Domain page',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.navigateTo(sites.external.exampleDomain);
    }
);