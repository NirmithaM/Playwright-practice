import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { HerokuPage } from '../../pages/heroku.page';
import type { PlaywrightWorld } from '../../support/custom-world';
import {
    sites,
    herokuTestData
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