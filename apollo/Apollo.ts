import { _write } from "./core/core";
import { Mods, RESET_MOD } from "./core/mods-manager";
import { ApolloTransformer, TermGraphicModeManager } from "./augmentations/types";
import { convertToString } from "./utils/convert-to-string";

interface ApolloConfiguration {
    content: string;
    mods: Mods;
    transformers: ApolloTransformer[];

    bellPartition: string;
    indentLevel: number;
}

interface ApolloOptions{
    autoWrite: boolean;
    autoEndLine: boolean;

};

const DEFAULT_APOLLO_CONFIG: ApolloConfiguration = {
    content: '',
    mods: new Mods(),
    transformers: [],

    bellPartition: '',
    indentLevel: 0,
};

const DEFAULT_APOLLO_OPTIONS: ApolloOptions = {
    autoWrite: false,
    autoEndLine: true,
}

export class Apollo implements TermGraphicModeManager {
    private configuration: ApolloConfiguration = DEFAULT_APOLLO_CONFIG;
    private options: ApolloOptions = DEFAULT_APOLLO_OPTIONS;

    private get autoWrite(): boolean {
        return this.options.autoWrite;
    }

    private get autoEndLine() : boolean {
        return this.options.autoEndLine;
    }

    private get content(): string {
        return this.configuration.content;
    }

    private get mods(): Mods {
        return this.configuration.mods;
    }

    private get transformers(): ApolloTransformer[] {
        return this.configuration.transformers;
    }

    private get indentLevel(): number {
        return this.configuration.indentLevel;
    }

    private get indentStr(): string {
        const { indentLevel }: ApolloConfiguration = this.configuration;
        return Array(indentLevel).fill('  ').join('');
    }

    get raw(): string {
        return JSON.stringify(this.toString());
    }

    constructor(config: Partial<ApolloConfiguration> = {}, options: Partial<ApolloOptions> = {}) {
        this.configuration = {
            ...DEFAULT_APOLLO_CONFIG,
            ...config,
        };
        this.options = {
            ...DEFAULT_APOLLO_OPTIONS,
            ...options,
        };
    }

    _(str: string): Apollo;
    _(apolloInstance: Apollo): Apollo;
    _(strings: TemplateStringsArray, ...values: any[]): Apollo;
    _(strings: TemplateStringsArray | string | Apollo, ...values: any[]): Apollo {
        const str: string = convertToString(strings, values);
        const transformedString: string = this.applyTransformations(str);
        const indentedString: string = this.applyIndentation(transformedString);
        const formatedStr: string = this.mods + indentedString;
        
        if (this.autoWrite) {
            _write(formatedStr);
            return new Apollo({
                indentLevel: this.indentLevel,
            }, {
                autoWrite: this.autoWrite,
            });
        }
    
        return new Apollo({
            content: this.content + formatedStr,
            indentLevel: this.indentLevel,
        }, this.options);
    };

    setOptions(options: ApolloOptions): Apollo {
        return new Apollo(
            this.configuration,
            {
                ...this.options,
                ...options,
            }
        );
    }

    addMod(...modeCodes: number[]): Apollo {
        return new Apollo(
            {
                ...this.configuration,
                mods: this.mods.addMod(...modeCodes),
            },
            this.options,
        );
    }

    transform(transformer: (str: string) => string) {
        return new Apollo(
            {
                ...this.configuration,
                transformers: [...this.transformers, transformer],
            },
            this.options,
        );
    }

    prefix(strings: TemplateStringsArray | string | Apollo, ...values: any[]): Apollo {
        const prefStr: string = convertToString(strings, values);
        const formatedPrefStr: string = RESET_MOD + this.mods + prefStr;

        return this.transform((str: string) => {
            return formatedPrefStr + str;
        });
    }

    suffix(strings: TemplateStringsArray | string | Apollo, ...values: any[]): Apollo {
        const suffStr: string = convertToString(strings, values);
        const formatedSuffStr: string = RESET_MOD + this.mods + suffStr;

        return this.transform((str: string) => {
            return str + formatedSuffStr;
        });
    }

    indent(augment: boolean = true): Apollo {
        return new Apollo(
            {
                ...this.configuration,
                indentLevel: this.indentLevel + (augment ? 1 : -1),
            },
            this.options,
        );
    }

    ringBell(partition: number | string, silenceDuration: number = 200, delay: number = 0): Apollo {

        return new Apollo(
            {
                ...this.configuration,
                bellPartition: '',
            },
            this.options,
        );
    }

    style(): Apollo {
        return this;
    }

    animate(): Apollo {
        return this;
    }

    empty(): Apollo {
        return new Apollo(
            {
                ...this.configuration,
                content: '',
            },
            this.options,
        );
    }

    write(): void {
        _write(this.toString() + RESET_MOD + (this.autoEndLine ? '\n' : ''));
    };

    log(): void {
        console.log(this.toString() + RESET_MOD);
    };

    info(): void {
        console.info(this.toString() + RESET_MOD);
    };

    warn(): void {
        console.warn(this.toString() + RESET_MOD);
    };

    error(): void {
        console.error(this.toString() + RESET_MOD);
    };

    toString(): string {
        return this.content + this.mods;
    };

    private applyTransformations(str: string): string {
        return this.transformers.reduce((str: string, transformer: (str: string) => string) => {
            return transformer(str);
        }, str);
    }

    private applyIndentation(str: string): string {
        return /\n$/.test(this.content)
            ? str.replace(/(^|\n)(.)/g, `$1${this.indentStr}$2`)
            : str.replace(/(\n)(.)/g, `$1${this.indentStr}$2`);
    }
}


export const apollo = new Apollo();