import { CSI } from "./core";

export class Mods {

    constructor(private modCodes: number[] = []) { }


    addMod(...modeCodes: number[]): Mods{
        return new Mods([...this.modCodes, ...modeCodes]);
    }
    
    toString(): string {
        return this.modCodes.length
            ? CSI`${this.modCodes.join(';')}m`
            : '';
    };
}

export const RESET_MOD: string = new Mods().addMod(0).toString();