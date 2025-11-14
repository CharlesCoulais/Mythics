import { Apollo } from "../../Apollo";
import { attachGraphicModifier, attachGraphicModifierMethod, forEachEntry } from "../../utils";
import { ansiBackgroundColors8, ansiColors256Shortcuts } from "../references";
import { AnsiBackgroundColor, ApolloTemplateMethod } from "../types";
import { Background } from "./background";


type ApolloBackgroundColorModifiersExtension = {
    [color in AnsiBackgroundColor]: Apollo;
};
type ApolloBackgroundColorMethodsExtension = {
    [color in `${AnsiBackgroundColor}_`]: ApolloTemplateMethod;
};


declare module "./background" {
    interface Background extends ApolloBackgroundColorModifiersExtension, ApolloBackgroundColorMethodsExtension { }
}


// Background Colors 8
forEachEntry(ansiBackgroundColors8, (colorName: string, colorCode: number) => {
    attachGraphicModifier(Background, colorName, [colorCode]);
    attachGraphicModifierMethod(Background, colorName, [colorCode]);
});

// Background Colors 256
for (let colorCode: number = 0; colorCode < 256; ++colorCode) {
    const colorName: string = `c${colorCode}`;

    attachGraphicModifier(Background, colorName, [48, 5, colorCode]);
    attachGraphicModifierMethod(Background, colorName, [48, 5, colorCode]);
}

// Background Colors 256 shortcuts
forEachEntry(ansiColors256Shortcuts, (colorName: string, colorCode: number) => {
    attachGraphicModifier(Background, colorName, [48, 5, colorCode]);
    attachGraphicModifierMethod(Background, colorName, [48, 5, colorCode]);
});