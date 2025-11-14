import { Apollo } from "../../Apollo";
import { attachGetter, attachGraphicModifier, attachGraphicModifierMethod, attachMethod, forEachEntry } from "../../utils";
import { modeReference } from "../references";
import { ApolloTemplateMethod, ApolloTransformer, ModeName } from "../types";
import { convertToString } from "../../utils/convert-to-string";


type ApolloTextTransformModifiersExtension = {
    [color in ModeName]: Apollo;
};

type ApolloTextTransformMethodsExtension = {
    [color in `${ModeName}_`]: (strings: TemplateStringsArray | string, ...values: any[]) => Apollo;
};

declare module "../../Apollo" {
    interface Apollo extends ApolloTextTransformModifiersExtension, ApolloTextTransformMethodsExtension {
        get trim(): Apollo;
        get lowerCase(): Apollo;
        get upperCase(): Apollo;
        get capitalize(): Apollo;
        get camelCase(): Apollo;
        get pascalCase(): Apollo;
        get snakeCase(): Apollo;
        get sSnakeCase(): Apollo;
        get kebabCase() : Apollo;

        trim_: ApolloTemplateMethod;
        lowerCase_: ApolloTemplateMethod;
        upperCase_: ApolloTemplateMethod;
        capitalize_: ApolloTemplateMethod;
        camelCase_: ApolloTemplateMethod;
        pascalCase_: ApolloTemplateMethod;
        snakeCase_: ApolloTemplateMethod;
        sSnakeCase_: ApolloTemplateMethod;
        kebabCase_ : ApolloTemplateMethod;
    }
}

// Modes
forEachEntry(modeReference, (modeName: string, modeCode: number) => {
    attachGraphicModifier(Apollo, modeName, [modeCode]);
    attachGraphicModifierMethod(Apollo, modeName, [modeCode]);
});

function normalizeName(str: string): string {
    return str
        .replace(/[\v\t\f\-_ ]+/g, ' ')
        .replace(/([a-z])([A-Z])/g, (match: string, char1: string, char2: string) => `${char1} ${char2.toLowerCase()}`)
        .trim()
        .toLowerCase();
}

const textTransformers = {
    trim: (str: string) => str.trim(),
    lowerCase: (str: string) => str.toLowerCase(),
    upperCase: (str: string) => str.toUpperCase(),
    capitalize: (str: string) => {
        return str.toLowerCase().replace(/(?:^|[\s-_])[a-z]/g, (match: string) => {
            return `${match.toUpperCase()}`;
        })
    },
    camelCase: (str: string) => {
        return normalizeName(str).replace(/\s([a-z])/g, (match: string, capture: string) => {
            return `${capture.toUpperCase()}`;
        })
    },
    pascalCase: (str: string) => {
        return normalizeName(str).replace(/(?:^|\s)([a-z])/g, (match: string, capture: string) => {
            return `${capture.toUpperCase()}`;
        })
    },
    snakeCase: (str: string) => {
        return normalizeName(str).replace(/\s+([a-z])/g, (match: string, capture: string) => {
            return `_${capture}`;
        })
    },
    sSnakeCase: (str: string) => {
        return normalizeName(str).toUpperCase().replace(/\s+([A-Z])/g, (match: string, capture: string) => {
            return `_${capture.toUpperCase()}`;
        })
    },
    kebabCase: (str: string) => {
        return normalizeName(str).replace(/\s+([a-z])/g, (match: string, capture: string) => {
            return `-${capture}`;
        })
    },
};

forEachEntry(textTransformers, (transformName: string, transformer: ApolloTransformer) => {
    attachGetter(Apollo, transformName, function(this: Apollo): Apollo {
        return this.transform(transformer);
    });

    attachMethod(Apollo, `${transformName}_`, function(this: Apollo, strings: TemplateStringsArray | string | Apollo, values: any[]): Apollo {
        const str: string = convertToString(strings, values);
        return this.transform(transformer)._(str);
    });
});
