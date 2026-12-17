import { When } from '@cucumber/cucumber';
import { HerokuPage } from '../../pages/heroku.page';
import type { PlaywrightWorld } from '../../support/custom-world';
import {
    sites,
    herokuTestData,
    type DialogKey,
    type DialogAction,
    type RadioColorKey,
    type RadioSportKey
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


// Browser navigation page
When('I navigate to the Heroku homepage',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.navigateTo(sites.heroku.baseUrl);
    }
);
//Browser navigation page
When('I go back in browser history',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.goBack();
    }
);
//Browser navigation page
When('I go forward in browser history',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.goForward();
    }
);
//Browser navigation page
When('I reload the current page',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.reload();
    }
);


//Checkbox page
When('I select the first checkbox and clear the second checkbox',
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


//Dynamic loading page
When('I click the Start button',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.clickDynamicStart();
    }
);



//JavaScript alerts page
When('I accept the JavaScript alert',
    async function (this: PlaywrightWorld) {
        await handleDialog(this, 'alert', 'accept');
    }
);
//JavaScript alerts page
When('I accept the JavaScript confirmation',
    async function (this: PlaywrightWorld) {
        await handleDialog(this, 'confirm', 'accept');
    }
);
//JavaScript alerts page
When('I dismiss the JavaScript confirmation',
    async function (this: PlaywrightWorld) {
        await handleDialog(this, 'confirm', 'dismiss');
    }
);
//JavaScript alerts page
When('I submit the JavaScript prompt',
    async function (this: PlaywrightWorld) {
        await handleDialog(
            this,
            'prompt',
            'accept',
            herokuTestData.javascriptAlerts.prompt.inputText
        );
    }
);


//Dynamic controls page
// Checkbox operations
When('I remove the dynamic checkbox',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.removeDynamicCheckbox();
    }
);
When('I add the dynamic checkbox back',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.addDynamicCheckbox();
    }
);

// Input field operations
When('I enable the dynamic input field',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.enableDynamicInput();
    }
);
When('I enter the configured text into the dynamic input field',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.fillDynamicInput(
            herokuTestData.dynamicControls.input.value
        );
    }
);
When('I disable the dynamic input field',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.disableDynamicInput();
    }
);



//Radio buttons page
When('I select the {string} color',
    async function (this: PlaywrightWorld, color: string) {
        const validColors: RadioColorKey[] = [
            'red',
            'blue',
            'green'
        ];
        if (!validColors.includes(color as RadioColorKey)) {
            throw new Error(`Invalid radio color: ${color}`);
        }
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.selectRadioColor(color as RadioColorKey);
    }
);

When('I select the {string} sport',
    async function (this: PlaywrightWorld, sport: string) {
        const validSports: RadioSportKey[] = [
            'football',
            'tennis'
        ];
        if (!validSports.includes(sport as RadioSportKey)) {
            throw new Error(`Invalid radio sport: ${sport}`);
        }
        const herokuPage = new HerokuPage(this.page);
        await herokuPage.selectRadioSport(sport as RadioSportKey);
    }
);