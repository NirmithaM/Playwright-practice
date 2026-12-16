import { type Locator, type Page } from '@playwright/test';
import type { DialogInfo } from '../support/custom-world';
import {
    sites,
    herokuSelectors,
    type DialogKey,
    type DialogAction
} from '../config/runtime-config';


export class HerokuPage {
    private readonly checkboxes: Locator;

    readonly alertResult: Locator;
    readonly dynamicFinishText: Locator;

    constructor(private readonly page: Page) {
        this.checkboxes = page.locator(
            herokuSelectors.checkboxes
        );

        this.alertResult = page.locator(
            herokuSelectors.javascriptAlerts.result
        );

        this.dynamicFinishText = page.locator(
            herokuSelectors.dynamicLoading.finishText
        );
    }

    private async openPath(path: string): Promise<void> {
        const url = new URL(path, sites.heroku.baseUrl).toString();

        await this.page.goto(url);
    }

    async openCheckboxPage(): Promise<void> {
        await this.openPath(sites.heroku.paths.checkboxes);
    }

    async openJavaScriptAlertsPage(): Promise<void> {
        await this.openPath(sites.heroku.paths.javascriptAlerts);
    }

    async openDynamicLoadingExample(example: number): Promise<void> {
        const path = sites.heroku.paths.dynamicLoading.replace(
            '{example}',
            String(example)
        );

        await this.openPath(path);
    }

    async navigateTo(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async goBack(): Promise<void> {
        await this.page.goBack();
    }

    async goForward(): Promise<void> {
        await this.page.goForward();
    }

    async reload(): Promise<void> {
        await this.page.reload();
    }

    getCheckbox(index: number): Locator {
        return this.checkboxes.nth(index);
    }

    async setCheckbox(index: number, checked: boolean): Promise<void> {
        const checkbox = this.getCheckbox(index);

        if (checked) {
            await checkbox.check();
        } else {
            await checkbox.uncheck();
        }
    }

    async clickDynamicStart(): Promise<void> {
        await this.page.getByRole('button', {
            name: herokuSelectors.dynamicLoading.startButtonName
        }).click();
    }

    async handleJavaScriptDialog(
        dialogKey: DialogKey,
        action: DialogAction,
        promptText?: string
    ): Promise<DialogInfo> {

        const buttonNames: Record<DialogKey, string> = {
            alert: herokuSelectors.javascriptAlerts.alertButtonName,
            confirm: herokuSelectors.javascriptAlerts.confirmButtonName,
            prompt: herokuSelectors.javascriptAlerts.promptButtonName
        };

        // Start listening for the dialog before clicking its button.
        const dialogPromise = this.page.waitForEvent('dialog');

        const clickPromise = this.page.getByRole('button', {
            name: buttonNames[dialogKey]
        }).click();

        const dialog = await dialogPromise;

        const dialogInfo: DialogInfo = {
            type: dialog.type(),
            message: dialog.message()
        };

        if (action === 'dismiss') {
            await dialog.dismiss();
        } else {
            await dialog.accept(promptText);
        }

        await clickPromise;

        return dialogInfo;
    }
}