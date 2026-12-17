import { World, setWorldConstructor, type IWorldOptions } from '@cucumber/cucumber';
import type { BrowserContext, Page } from '@playwright/test';
import type { DialogKey, DialogAction } from '../config/runtime-config';

export interface DialogInfo {
    type: string;
    message: string;
}

//use it to share the browser page between that scenario's Given, When and Then steps.
export class PlaywrightWorld extends World {
    context!: BrowserContext;
    page!: Page;

    dialogKey?: DialogKey;   //Identifies which dialog is being tested: alert, confirm or prompt.
    dialogAction?: DialogAction; //Stores whether we accepted or dismissed the dialog.
    dialogInfo?: DialogInfo;  //Stores the dialog type and message captured from the browser.

    constructor(options: IWorldOptions) {
        super(options);
    }
}

setWorldConstructor(PlaywrightWorld);