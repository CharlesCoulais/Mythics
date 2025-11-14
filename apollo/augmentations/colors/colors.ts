import { Apollo } from "../../Apollo";
import { attachGraphicModifier, attachGraphicModifierMethod, forEachEntry, parseColorArgstoRGBColor } from "../../utils";
import { ansiColors256Shortcuts, ansiForegroundColors8 } from "../references";
import { AnsiForegroundColor, ApolloTemplateMethod, ColorValue, RGBColor } from "../types";


type ApolloColorModifiersExtension = {
    [color in AnsiForegroundColor]: Apollo;
};

type ApolloColorMethodsExtension = {
    [color in `${AnsiForegroundColor}_`]: ApolloTemplateMethod;
};

declare module "../../Apollo" {
    interface Apollo extends ApolloColorModifiersExtension, ApolloColorMethodsExtension {
        rgb(hexaColorString: string): Apollo;
        rgb(rgbColor: RGBColor): Apollo;
        rgb(redValue: ColorValue, greenValue: ColorValue, blueValue: ColorValue): Apollo;
    }
}

// Foreground Colors 8
forEachEntry(ansiForegroundColors8, (colorName: string, colorCode: number) => {
    attachGraphicModifier(Apollo, colorName, [colorCode]);
    attachGraphicModifierMethod(Apollo, colorName, [colorCode]);
});
    
// Foreground Colors 256
for (let colorCode: number = 0; colorCode < 256; ++colorCode) {
    const colorName: string = `c${colorCode}`;

    attachGraphicModifier(Apollo, colorName, [38, 5, colorCode]);
    attachGraphicModifierMethod(Apollo, colorName, [38, 5, colorCode]);
}

// Foreground Colors 256 shortcuts
forEachEntry(ansiColors256Shortcuts, (colorName: string, colorCode: number) => {
    attachGraphicModifier(Apollo, colorName, [38, 5, colorCode]);
    attachGraphicModifierMethod(Apollo, colorName, [38, 5, colorCode]);
});

// Foreground Color RGB
Apollo.prototype.rgb = function(this: Apollo, ...colorArgs: any[]): Apollo {
    const rgb: RGBColor | null = parseColorArgstoRGBColor(colorArgs);

    if (rgb === null) {
        throw new TypeError('Argument should be of type hexa string or RGB object');
    }
    const { red, green, blue } = rgb;
    return this.addMod(38, 2, red, green, blue);
};
