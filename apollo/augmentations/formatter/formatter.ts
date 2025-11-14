import { ColorValue, RGBColor } from "../types";
import { Apollo, apollo } from "../../Apollo";
import { parseColorArgstoRGBColor } from "../../utils";
import '../colors/colors';

declare module "../../apollo" {
    interface Apollo {
        $(...args: any[]): Apollo;
    }
}


type TypeString =
    | 'null'
    | 'undefined'
    | 'string'
    | 'number'
    | 'bigint'
    | 'boolean'
    | 'symbol'
    | 'object'
    | 'function'
    | 'array'
    | 'regexp';

const typeStyles: { [key in TypeString]: (arg: any) => Apollo } = {
    undefined(this: Apollo, ): Apollo {
        return this.reset.white._`undefined`;
    },
    null(this: Apollo, ): Apollo {
        return this.reset.magenta_`null`;
    },
    string(this: Apollo, arg: string): Apollo {
        return apollo.reset.blue_`"${arg}"`;
    },
    number(this: Apollo, arg: number): Apollo {
        return this.reset.yellow_`${arg}`;
    },
    bigint(this: Apollo, arg: number): Apollo {
        return this.reset.yellow_`${arg.toString()}`.magenta_`n`;
    },
    boolean(this: Apollo, arg: boolean): Apollo {
        return arg ? this.reset.green_`true` : this.reset.red_`false`;
    },
    symbol(this: Apollo, arg: number): Apollo {
        return this.reset._`${arg.toString()}`;
    },
    object(this: Apollo, arg: object): Apollo{
        const entryEnd : string = apollo.reset.white_`,\n`.toString();
        const entrySeparator : string = apollo.reset.white_`: `.toString();
        const keyStyle: string = apollo.reset.gray.toString();
        const content : string = Object.entries(arg)
            .map(([key, value]: [string, any]) => {
                return keyStyle + key + entrySeparator + format.call(this, value);
            })
            .join(entryEnd);

        return this.reset.white_`{\n`.indent()._(content).indent(false).reset.white_(`\n}`);
    },
    array(this: Apollo, arg: any[]) {
        const isContainingRecursiveValue: boolean = arg.some((item: any): boolean => {
            return typeOf(item) === 'object' || typeOf(item) === 'array'
        });

        const separator : string = isContainingRecursiveValue
            ? apollo.reset.white_`,\n`.toString()
            : apollo.reset.white_`, `.toString();

        const content : string = arg
            .map((item: any) => format.call(this, item))
            .join(separator);

        return isContainingRecursiveValue
            ? this.reset.white_`[\n`.indent()._(content).indent(false).reset.white_(`\n]`)
            : this.reset.white_`[`._(content).reset.white_(`]`);
    },
    function(this: Apollo, arg: number): Apollo {
        const f: string = apollo.reset.italic.magenta_`f `.reset.toString();
        const fnStr: string = arg.toString()
        /*
         * New Lines
         */
            // new line after every ";"
            .replace(/;/g, ';\n')
            // new line after function first "{"
            .replace(/(^[^{]+\{)([^\n])/, '$1\n$2')
            // new line before closing function "}"
            .replace(/([^;\n])}$/, '$1;\n}')

            .replace(/\{\n\s*|\n\s*\}?/g, ((): ((match: string) => string) => {
                let indentStr: string = '';

                return (match: string): string => {
                    if (match.slice(0, 1) === '{') {
                        console.log('indent++');
                        indentStr += '  ';
                        return `{\n${indentStr}`;
                    } else if (match.slice(-1) === '}') {
                        console.log('indent--');
                        indentStr = indentStr.slice(0, indentStr.length - 2);
                        return `\n${indentStr}}`;
                    }

                    return `\n${indentStr}`
                };
            })())
        /*
         * Spaces
         */
            // space after function "()"
            .replace(/^([^(]*\([^)]*\))\s*/, '$1 ')
            // space arround operators (=>, =, ==, ===, &, &&, |, ||, *, /, %, +, -)
            .replace(/\s*(=>|=+(?!>)|&+|\|+|\*|\:|\%|(?<!\+)\+(?!\+)|(?<!\-)\-(?!\-))\s*/g, ' $1 ')
            // space after ","
            .replace(/\s*,\s*/g, ', ')
            // replace "function" keyword
            .replace(/^function\s*/, f);

        return this.reset.italic_(fnStr);
    },
    regexp(this: Apollo, arg: RegExp): Apollo {
        const argStr: string = arg.toString();
        const formattedArgStr: string = argStr
            .replace(/^(\/)(\^)?(.*[^$])(\$)?(\/)(\w*)$/g, (match: string, ...captures: string[]) => {
                const [c1, c2, c3, c4, c5, c6] = captures;

                const content: string = (c3 || '').replace(/\((?:\?:|\?<[^>]+>)/g, (match) => {
                    return apollo.reset.yellow_(match).reset.red.toString();
                });

                return apollo
                    .reset.red_(c1 || '')
                    .reset.yellow_(c2 || '')
                    .reset.red_(content)
                    .reset.yellow_(c4 || '')
                    .reset.red_(c5 || '')
                    .reset.blue_(c6 || '')
                    .toString();
            });

        return this.reset.red_(formattedArgStr);
    },
};

function typeOf(arg: any): TypeString {
    if (arg === null) {
        return 'null';
    }
    if (arg instanceof Array) {
        return 'array';
    }
    if (arg instanceof RegExp) {
        return 'regexp';
    }
    return typeof arg;
}

function format(this: Apollo, arg: any): Apollo {
    const typeStr: TypeString = typeOf(arg);
    return typeStyles[typeStr].call(this, arg);
}

Apollo.prototype.$ = function(this: Apollo, ...args: any[]): Apollo {
    return this._(args
        .map((arg: any): Apollo => format.call(this, arg))
        .join(' ')
    );
};
