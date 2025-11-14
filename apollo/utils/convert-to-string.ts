import { Apollo } from "../Apollo";

export function convertToString(str: string): string;
export function convertToString(apolloInstance: Apollo): string;
export function convertToString(strings: TemplateStringsArray, ...values: any[]): string;
export function convertToString(strings: TemplateStringsArray | string | Apollo, ...values: any[]): string;
export function convertToString(strings: TemplateStringsArray | string | Apollo, ...values: any[]): string {
    if (strings instanceof Apollo) {
        return strings + '';
    }

    if (typeof strings === 'string') {
        return strings;
    }
    
    return String.raw({ raw: strings }, ...values);
}