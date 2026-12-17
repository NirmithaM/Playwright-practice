import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { HerokuPage } from '../../pages/heroku.page';
import type { PlaywrightWorld } from '../../support/custom-world';
import {
    sites,
    herokuTestData,
    type RadioColorKey,
    type RadioSportKey
} from '../../config/runtime-config';


//Browser navigation page
Then(
    'the Heroku homepage should be displayed',
    async function (this: PlaywrightWorld) {
        await expect(this.page).toHaveURL(
            sites.heroku.baseUrl
        );
        await expect(this.page).toHaveTitle(
            herokuTestData.browserNavigation.herokuHomeTitle
        );
    }
);
//Browser navigation page
Then(
    'the Example Domain page should be displayed',
    async function (this: PlaywrightWorld) {
        await expect(this.page).toHaveURL(
            sites.external.exampleDomain
        );
        await expect(this.page).toHaveTitle(
            herokuTestData.browserNavigation.exampleDomainTitle
        );
    }
);


//Checkbox page
Then(
    'the first checkbox should be checked and the second should be unchecked',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await expect(
            herokuPage.getCheckbox(
                herokuTestData.checkboxes.firstIndex
            )
        ).toBeChecked();

        await expect(
            herokuPage.getCheckbox(
                herokuTestData.checkboxes.secondIndex
            )
        ).not.toBeChecked();
    }
);

//JavaScript alerts page
Then(
    'the JavaScript dialog details and result should match the YAML data',
    async function (this: PlaywrightWorld) {

        if (!this.dialogKey || !this.dialogAction || !this.dialogInfo) {
            throw new Error('JavaScript dialog information was not captured');
        }

        const expectedDialog =
            herokuTestData.javascriptAlerts[this.dialogKey];

        expect(this.dialogInfo.type).toBe(expectedDialog.type);
        expect(this.dialogInfo.message).toBe(expectedDialog.message);

        let expectedResult: string;

        switch (this.dialogKey) {
            case 'alert':
                expectedResult =
                    herokuTestData.javascriptAlerts.alert.result;
                break;

            case 'confirm':
                expectedResult =
                    this.dialogAction === 'accept'
                        ? herokuTestData.javascriptAlerts.confirm.acceptResult
                        : herokuTestData.javascriptAlerts.confirm.dismissResult;
                break;

            case 'prompt':
                expectedResult =
                    herokuTestData.javascriptAlerts.prompt.result;
                break;
        }

        const herokuPage = new HerokuPage(this.page);

        await expect(herokuPage.alertResult).toHaveText(expectedResult);
    }
);

//Dynamic loading page
Then(
    'the dynamic loading message should be displayed',
    async function (this: PlaywrightWorld) {

        const herokuPage = new HerokuPage(this.page);

        await expect(herokuPage.dynamicFinishText).toHaveText(
            herokuTestData.dynamicLoading.expectedText,
            {
                timeout: herokuTestData.dynamicLoading.assertionTimeout
            }
        );
    }
);



//Dynamic controls page
// Checkbox validations
Then('the checkbox should be removed with the expected message',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        const timeout = herokuTestData.dynamicControls.assertionTimeout;

        await expect(herokuPage.dynamicCheckbox).toHaveCount(0, {
            timeout
        });

        await expect(herokuPage.dynamicCheckboxMessage).toHaveText(
            herokuTestData.dynamicControls.checkbox.removedMessage,
            { timeout }
        );

        await expect(herokuPage.dynamicCheckboxActionButton).toHaveText(
            herokuTestData.dynamicControls.checkbox.buttonAfterRemoveText
        );
    }
);

Then('the checkbox should be restored with the expected message',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        const timeout = herokuTestData.dynamicControls.assertionTimeout;

        await expect(herokuPage.dynamicCheckbox).toBeVisible({
            timeout
        });

        await expect(herokuPage.dynamicCheckboxMessage).toHaveText(
            herokuTestData.dynamicControls.checkbox.addedMessage,
            { timeout }
        );

        await expect(herokuPage.dynamicCheckboxActionButton).toHaveText(
            herokuTestData.dynamicControls.checkbox.buttonAfterAddText
        );
    }
);

// Input field validations
Then('the dynamic input field should be enabled with the expected message',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        const timeout = herokuTestData.dynamicControls.assertionTimeout;

        await expect(herokuPage.dynamicInput).toBeEnabled({
            timeout
        });

        await expect(herokuPage.dynamicInputMessage).toHaveText(
            herokuTestData.dynamicControls.input.enabledMessage,
            { timeout }
        );

        await expect(herokuPage.dynamicInputActionButton).toHaveText(
            herokuTestData.dynamicControls.input.buttonAfterEnableText
        );
    }
);

Then('the dynamic input field should contain the configured text',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        await expect(herokuPage.dynamicInput).toHaveValue(
            herokuTestData.dynamicControls.input.value
        );
    }
);

Then('the dynamic input field should be disabled with the expected message',
    async function (this: PlaywrightWorld) {
        const herokuPage = new HerokuPage(this.page);
        const timeout = herokuTestData.dynamicControls.assertionTimeout;

        await expect(herokuPage.dynamicInput).toBeDisabled({
            timeout
        });

        await expect(herokuPage.dynamicInputMessage).toHaveText(
            herokuTestData.dynamicControls.input.disabledMessage,
            { timeout }
        );

        await expect(herokuPage.dynamicInputActionButton).toHaveText(
            herokuTestData.dynamicControls.input.buttonAfterDisableText
        );
    }
);


//Radio buttons page
Then(
    'the {string} color should be selected and the default color should be deselected',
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

        const selectedColor = color as RadioColorKey;
        const defaultColor = herokuTestData.radioButtons.initialColor;

        await expect(
            herokuPage.radioColors[selectedColor]
        ).toBeChecked();

        await expect(
            herokuPage.radioColors[defaultColor]
        ).not.toBeChecked();

        await expect(herokuPage.radioResult).toHaveText(
            herokuTestData.radioButtons.expectedColorResult
        );
    }
);

Then(
    'the {string} sport should be selected and Hockey should be disabled',
    async function (this: PlaywrightWorld, sport: string) {
        const validSports: RadioSportKey[] = [
            'football',
            'tennis'
        ];

        if (!validSports.includes(sport as RadioSportKey)) {
            throw new Error(`Invalid radio sport: ${sport}`);
        }

        const herokuPage = new HerokuPage(this.page);

        const selectedSport = sport as RadioSportKey;

        await expect(
            herokuPage.radioSports[selectedSport]
        ).toBeChecked();

        await expect(
            herokuPage.radioSports.tennis
        ).not.toBeChecked();

        await expect(
            herokuPage.radioSports.hockey
        ).toBeDisabled();

        await expect(herokuPage.radioResult).toHaveText(
            herokuTestData.radioButtons.expectedSportResult
        );
    }
);
