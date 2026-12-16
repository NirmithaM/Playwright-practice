import { When } from '@cucumber/cucumber';

import { HerokuPage } from '../../pages/heroku.page';

import type { PlaywrightWorld } from '../../support/custom-world';

import {
    sites,
    herokuTestData,
    type DialogKey,
    type DialogAction,
} from '../../config/runtime-config';

async function handleDialog(
    world: PlaywrightWorld,
    dialogKey: DialogKey,
    action: DialogAction,
    promptText?: string
): Promise<void> {

    const herokuPage = new HerokuPage(world.page);

    world.dialogKey = dialogKey;
    world.dialogAction = action;

    world.dialogInfo = await herokuPage.handleJavaScriptDialog(
        dialogKey,
        action,
        promptText
    );
}

When(
    'I navigate to the Heroku homepage',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.navigateTo(sites.heroku.baseUrl);
    }
);

When(
    'I go back in browser history',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.goBack();
    }
);

When(
    'I go forward in browser history',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.goForward();
    }
);

When(
    'I reload the current page',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.reload();
    }
);

When(
    'I select the first checkbox and clear the second checkbox',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.setCheckbox(
            herokuTestData.checkboxes.firstIndex,
            true
        );

        await herokuPage.setCheckbox(
            herokuTestData.checkboxes.secondIndex,
            false
        );
    }
);

When(
    'I click the Start button',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await herokuPage.clickDynamicStart();
    }
);

When(
    'I accept the JavaScript alert',
    async function (this: PlaywrightWorld) {

        await handleDialog(this, 'alert', 'accept');
    }
);

When(
    'I accept the JavaScript confirmation',
    async function (this: PlaywrightWorld) {

        await handleDialog(this, 'confirm', 'accept');
    }
);

When(
    'I dismiss the JavaScript confirmation',
    async function (this: PlaywrightWorld) {

        await handleDialog(this, 'confirm', 'dismiss');
    }
);

When(
    'I submit the JavaScript prompt',
    async function (this: PlaywrightWorld) {

        await handleDialog(
            this,
            'prompt',
            'accept',
            herokuTestData.javascriptAlerts.prompt.inputText
        );
    }
);