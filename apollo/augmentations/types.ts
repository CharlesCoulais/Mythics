import { Apollo } from "../Apollo";
import { ansiBackgroundColors8, ansiColors256Shortcuts, ansiForegroundColors8, modeReference } from "./references";


type Enumerate<N extends number, Acc extends number[] = []> = Acc['length'] extends N
  ? Acc[number]
  : Enumerate<N, [...Acc, Acc['length']]>

export type Range<F extends number, T extends number> = Exclude<Enumerate<T>, Enumerate<F>>;

export type ColorValue = Range<0, 256>;
export interface RGBColor {
    red: ColorValue;
    green: ColorValue;
    blue: ColorValue;
}

export type ModeName = keyof typeof modeReference;
export type AnsiForegroundColor8 = keyof typeof ansiForegroundColors8;
export type AnsiBackgroundColor8 = keyof typeof ansiBackgroundColors8;
export type AnsiColor8 = AnsiForegroundColor8 | AnsiForegroundColor8;
export type AnsiColor256 = `c${ColorValue}`;
export type AnsiColor256Shortcut = keyof typeof ansiColors256Shortcuts;

export type AnsiForegroundColor = AnsiForegroundColor8 | AnsiColor256 | AnsiColor256Shortcut;
export type AnsiBackgroundColor = AnsiBackgroundColor8 | AnsiColor256 | AnsiColor256Shortcut;
export type AnsiColor = AnsiColor8 | AnsiColor256 | AnsiColor256Shortcut;

export interface TermGraphicModeManager {
    addMod(...modeCodes: number[]): Apollo;
    _(str: string): Apollo;
    _(apolloInstance: Apollo): Apollo;
    _(strings: TemplateStringsArray, ...values: any[]): Apollo;
}

export type Class<T = any> = new(...args: any[]) => T;
export type ApolloTransformer = (str: string) => string;
export type ApolloTemplateMethod = 
  & ((str: string) => Apollo)
  & ((apolloInstance: Apollo) => Apollo)
  & ((strings: TemplateStringsArray, ...values: any[]) => Apollo);