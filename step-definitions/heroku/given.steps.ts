import { Given } from '@cucumber/cucumber';
import { HerokuPage } from '../../pages/heroku.page';
import type { PlaywrightWorld } from '../../support/custom-world';
import { sites } from '../../config/runtime-config';

//Browser navigation page
Given(
    'I open the Example Domain page',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.navigateTo(sites.external.exampleDomain);
    }
);

//Checkbox page
Given(
    'I am on the Heroku checkbox page',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.openCheckboxPage();
    }
);

// Dynamic loading page
Given(
    'I open dynamic loading example {int}',
    async function (this: PlaywrightWorld, example: number) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.openDynamicLoadingExample(example);
    }
);

// JavaScript alerts page
Given(
    'I am on the Heroku JavaScript alerts page',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.openJavaScriptAlertsPage();
    }
);

// Dynamic controls page
Given(
    'I am on the Heroku Dynamic Controls page',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.openDynamicControlsPage();
    }
);

// Radio buttons page
Given('I am on the Heroku Radio Buttons page',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.openRadioButtonsPage();
    }
);

