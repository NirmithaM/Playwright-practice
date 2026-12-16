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

    dialogKey?: DialogKey;
    dialogAction?: DialogAction;
    dialogInfo?: DialogInfo;

    constructor(options: IWorldOptions) {
        super(options);
    }

}

setWorldConstructor(PlaywrightWorld);