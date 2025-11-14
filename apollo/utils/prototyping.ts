import { Apollo } from "../Apollo";
import { Class, TermGraphicModeManager } from "../augmentations/types";
import { convertToString } from "./convert-to-string";


export function attachGetter<T extends Class, U = any>(constructor: T, getterName: string, fn: () => U): void {
    Object.defineProperty(constructor.prototype, getterName, {
        get(this: T): U {
            return fn.call(this);
        },
    });
}

export function attachMethod<T extends Class, U = any>(constructor: T, methodName: string, fn: (...args: any) => U): void {
    constructor.prototype[methodName] = function _(...args: []): U {
        return fn.apply(this, args);
    }
}

export function attachGraphicModifier<T extends TermGraphicModeManager>(constructor: Class<T>, getterName: string, codeValue: number[]): void {
    attachGetter(constructor, getterName, function(this: T): Apollo {
        return this.addMod(...codeValue);
    });
}

export function attachGraphicModifierMethod<T extends TermGraphicModeManager>(constructor: Class<T>, methodBaseName: string, codeValue: number[]): void {
    const methodName: string = `${methodBaseName}_`;

    attachMethod(constructor, methodName, function(this: T, strings: TemplateStringsArray | string, ...values: any[]): Apollo {
        const str: string = convertToString(strings, values);
        return this.addMod(...codeValue)._(str);
    });
}