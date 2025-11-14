import { ColorValue, RGBColor } from "../types";
import { Apollo } from "../../Apollo";
import { parseColorArgstoRGBColor } from "../../utils";
import '../colors/colors';

declare module "../../apollo" {
    interface Apollo {
        gradient(startHexaColorString: string, endHexaColorString: string): (strings: TemplateStringsArray | string, ...values: any[]) => Apollo;
        gradient(startRgbColor: RGBColor, endRgbColor: RGBColor): (strings: TemplateStringsArray | string, ...values: any[]) => Apollo;
    }
}

Apollo.prototype.gradient = function(startColor: RGBColor | string, endColor: RGBColor | string) {
    const startRgbColor = parseColorArgstoRGBColor([startColor]);
    const endRgbColor = parseColorArgstoRGBColor([endColor]);
    const redRange: number =  endRgbColor.red - startRgbColor.red;
    const greenRange: number = endRgbColor.green -startRgbColor.green;
    const blueRange: number = endRgbColor.blue - startRgbColor.blue;


    return (strings: TemplateStringsArray | string, ...values: any[]): Apollo => {
        const str: string = String.raw({ raw: strings }, ...values);
        const length: number = str.length;

        return Array.from(str).reduce((apolloInstance: Apollo, letter: string, index: number) => {
            const ratio : number = index / (length - 1);
            const currentColor: RGBColor = {
                red: Math.round(startRgbColor.red + redRange * ratio) as ColorValue,
                green: Math.round(startRgbColor.green + greenRange * ratio) as ColorValue,
                blue: Math.round(startRgbColor.blue + blueRange * ratio) as ColorValue,
            };

            return apolloInstance.rgb(currentColor)._(letter);
        }, this);
    };
}