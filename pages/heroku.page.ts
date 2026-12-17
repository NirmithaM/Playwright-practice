import { type Locator, type Page } from '@playwright/test';
import type { DialogInfo } from '../support/custom-world';
import {
    sites,
    herokuSelectors,
    type DialogKey,
    type DialogAction,
    type RadioColorKey,
    type RadioSportKey
} from '../config/runtime-config';


export class HerokuPage {
    private readonly checkboxes: Locator;

    readonly alertResult: Locator;
    readonly dynamicFinishText: Locator;

    readonly dynamicCheckbox: Locator;
    readonly dynamicCheckboxActionButton: Locator;
    readonly dynamicCheckboxMessage: Locator;
 
    readonly dynamicInput: Locator;
    readonly dynamicInputActionButton: Locator;
    readonly dynamicInputMessage: Locator;

    readonly radioColors: Record<RadioColorKey, Locator>;
    readonly radioSports: Record<RadioSportKey | 'hockey', Locator>;
    readonly radioResult: Locator;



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

        //dunamic controls locator initialization:
        this.dynamicCheckbox = page.locator(
            herokuSelectors.dynamicControls.checkbox
        );
        this.dynamicCheckboxActionButton = page.locator(
            herokuSelectors.dynamicControls.checkboxActionButton
        );
        this.dynamicCheckboxMessage = page.locator(
            herokuSelectors.dynamicControls.checkboxMessage
        );

        this.dynamicInput = page.locator(
            herokuSelectors.dynamicControls.input
        );
        this.dynamicInputActionButton = page.locator(
            herokuSelectors.dynamicControls.inputActionButton
        );
        this.dynamicInputMessage = page.locator(
             herokuSelectors.dynamicControls.inputMessage
        );

        //radio buttons locators initialization
        this.radioColors = {
            red: page.locator(herokuSelectors.radioButtons.colors.red),
            blue: page.locator(herokuSelectors.radioButtons.colors.blue),
            green: page.locator(herokuSelectors.radioButtons.colors.green)
        };

        this.radioSports = {
            football: page.locator(herokuSelectors.radioButtons.sports.football),
            tennis: page.locator(herokuSelectors.radioButtons.sports.tennis),
            hockey: page.locator(herokuSelectors.radioButtons.sports.hockey)
        };

        this.radioResult = page.locator(
            herokuSelectors.radioButtons.result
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


    // Dynamic controls page
    async openDynamicControlsPage(): Promise<void> {
       await this.openPath(sites.heroku.paths.dynamicControls);
    }

    // Checkbox operations
    async removeDynamicCheckbox(): Promise<void> {
       await this.dynamicCheckboxActionButton.click();
    }
    async addDynamicCheckbox(): Promise<void> {
       await this.dynamicCheckboxActionButton.click();
    } 

    // Input field operations
    async enableDynamicInput(): Promise<void> {
       await this.dynamicInputActionButton.click();
    }
    async fillDynamicInput(value: string): Promise<void> {
       await this.dynamicInput.fill(value);
    }
    async disableDynamicInput(): Promise<void> {
        await this.dynamicInputActionButton.click();
    }

    //radio buttons page
    async openRadioButtonsPage(): Promise<void> {
        await this.openPath(sites.heroku.paths.radioButtons);
    }

    async selectRadioColor(color: RadioColorKey): Promise<void> {
        await this.radioColors[color].check();
    }

    async selectRadioSport(sport: RadioSportKey): Promise<void> {
        await this.radioSports[sport].check();
    }


}

