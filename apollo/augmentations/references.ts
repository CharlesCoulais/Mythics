export const modeReference = {
    reset: 0,
    bold: 1,
    faint: 2,
    italic: 3,
    underline: 4,
    blinking: 5,
    reverse: 7,
    hidden: 8,
    strikethrough: 9,
    doubleUnderline: 21,

    noBold: 22,
    noFaint: 22,
    noItalic: 23,
    noUnderline: 24,
    noBlinking: 25,
    noReverse: 27,
    noHidden: 28,
    noStrikethrough: 29,
};

export const ansiForegroundColors8 = {
    // colors
    black: 30,
    red: 31,
    green: 32,
    yellow: 33,
    blue: 34,
    magenta: 35,
    cyan: 36,
    white: 37,

    // default color
    default: 39,

    // bright colors
    gray: 90,
    bBlack: 90,
    bRed: 91,
    bGreen: 92,
    bYellow: 93,
    bBlue: 94,
    bMagenta: 95,
    bCyan: 96,
    bWhite: 97,
};

export const ansiBackgroundColors8 = {
    // background colors
    black: 40,
    red: 41,
    green: 42,
    yellow: 43,
    blue: 44,
    magenta: 45,
    cyan: 46,
    white: 47,

    // default background color
    default: 49,

    // background bright colors
    bBlack: 100,
    bRed: 101,
    bGreen: 102,
    bYellow: 103,
    bBlue: 104,
    bMagenta: 105,
    bCyan: 106,
    bWhite: 107,
};

export const ansiColors8 = {
    ...ansiForegroundColors8,
    ...Object.entries(ansiBackgroundColors8).reduce((cumulator, [colorName, value]) => {
        const bgColorName = `bg${colorName[0].toUpperCase()}${colorName.substring(1)}`
        cumulator[bgColorName] = value;
        return cumulator;
    }, {} as { [key: string]: number }),
}


export const ansiColors256Shortcuts = {
    grey: 8,
    orange: 208,
};