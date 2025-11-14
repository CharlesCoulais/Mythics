import { ColorValue, RGBColor } from "../augmentations/types";

export function parseRgb(hexaString: string): RGBColor {
    const match: RegExpMatchArray | null = hexaString.match(/^#?([a-f0-9]{2})([a-f0-9]{2})([a-f0-9]{2})$/i);
    
    if (!match) {
        throw new Error('String Hexa Color not valid');
    }

    const [ red, green, blue ]: ColorValue[] = Array.from(match).slice(1)
        .map((hexa: string) => parseInt(hexa, 16) as ColorValue);

    return { red, green, blue };
}


export function parseColorArgstoRGBColor(colorArgs: [string | RGBColor] | ColorValue[]): RGBColor {
    switch(colorArgs.length) {
        case 1:
            const [ colorArg ] = colorArgs;

            if (typeof colorArg === 'string') {
                return parseRgb(colorArg);
            } else if (typeof colorArg === 'object') {
                return colorArg as RGBColor;
            }
            
            break;
        case 3:
            const [ red, blue, green ] =  colorArgs as ColorValue[];
            return { red, blue, green };
    }

    throw new Error('Invalid color');
}