/*
    Based on:
    https://gist.github.com/fnky/458719343aabd01cfb17a3a4f7296797
    https://en.wikipedia.org/wiki/ANSI_escape_code
*/


export function _delay(duration: number = 0): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(resolve, duration);
    });
}

export function _write(str: string): void {
    process.stdout.write(str);
}

export function _writeLine(str: string): void {
    _write(`${str}\n`);
}

export async function _rhythmicWrite(str: string, delayDuration: number = 50): Promise<void> {
    if (str.length === 0) {
        return;
    }

    _write(str[0]);
    await _delay(delayDuration);
    await _rhythmicWrite(str.substring(1), delayDuration);
};

export async function _readOnce(str?: string): Promise<string> {
    return new Promise(resolve => {
    
        process.stdin
            .setEncoding('utf8')
            .setRawMode(true)
            .once('readable', () => {
                const buffer = process.stdin.read();
                process.stdin.setRawMode(false);
                const str = JSON.stringify(buffer);
        
                resolve(str);
            });

        if (typeof str === 'string') {
            _write(str);
        }
    });
}

export function _raw(sequence: string, strings: TemplateStringsArray, values: any[]): string {
    const contentStr: string = String.raw({ raw: strings }, ...values);
    return `${sequence}${contentStr}`;
};


// Sound

export async function _bell(bellCount: number = 1, silenceDuration: number = 200): Promise<void> {
    if (bellCount <= 0) {
        return;
    }

    const partition: string = new Array(bellCount).fill(`\x07`).join('');
    await _rhythmicWrite(partition, silenceDuration);
};

// ex: rhythm('***___**__*_**__***');
export async function _rhythm(rhythmStr: string = '', silenceDuration: number = 200): Promise<void> {
    if (rhythmStr && !/^(?:\*|_)+$/.test(rhythmStr)) {
        throw new Error('rhytm string is not valid');
    }
    
    const partition: string = rhythmStr.replace(/\*/g, '\x07').replace(/_/g, '\x00');
    await _rhythmicWrite(partition, silenceDuration);
};


// Sequences

export const ESC = (strings: TemplateStringsArray, ...values: any[]): string => {
    return _raw(`\x1b`, strings, values);
};

export const CSI = (strings: TemplateStringsArray, ...values: any[]): string => {
    return _raw(ESC`[`, strings, values);
};

export const DCS = (strings: TemplateStringsArray, ...values: any[]): string => {
    return _raw(ESC`P`, strings, values);
};

export const OSC = (strings: TemplateStringsArray, ...values: any[]): string => {
    return _raw(ESC`]`, strings, values);
};
