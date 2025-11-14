import { Apollo } from "../../Apollo";
import { convertToString } from "../../utils/convert-to-string";
import { TermGraphicModeManager } from "../types";


declare module "../../Apollo" {
    interface Apollo { 
        get bg(): Background;
    }
}

Object.defineProperty(Apollo.prototype, 'bg', {
    get(this: Apollo): Background {
        return new Background(this);
    },
});

export class Background implements TermGraphicModeManager {

    constructor(private apollo: Apollo) {}


    addMod(...modCodes: number[]): Apollo {
        return this.apollo.addMod(...modCodes);
    }

    _(str: string): Apollo;
    _(apolloInstance: Apollo): Apollo;
    _(strings: TemplateStringsArray, ...values: any[]): Apollo;
    _(strings: TemplateStringsArray | string | Apollo, ...values: any[]): Apollo {
        const str: string = convertToString(strings, values);
        return this.apollo._(str);
    }
}