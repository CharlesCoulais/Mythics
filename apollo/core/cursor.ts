import { CSI, ESC, _readOnce, _write } from "./core";

export interface Cursor {
    home(): Cursor;
    // Cursor Up
    up(line?: number): Cursor;
    // Cursor Down
    down(line?: number): Cursor;
    // Cursor Forward
    forward(column?: number): Cursor;
    // Cursor Back
    backward(column?: number): Cursor;
    // Cursor Next Line
    nextLine(line?: number): Cursor;
    // Cursor Previous Line
    previousLine(line?: number): Cursor;
    // Cursor Horizontal Absolute
    setHorizontal(column: number): Cursor;
    setPosition(line: number, column: number): Cursor;
    getPosition(): Promise<CursorPosition>;
    lineUp(): Cursor;
    xSavePosition(): Cursor;
    xRestorePosition(): Cursor;
    savePosition(): Cursor;
    restorePosition(): Cursor;
};

export interface CursorPosition {
    rows: number;
    cols: number;
};
interface RawCursorPosition {
    rows?: string;
    cols?: string;
};

export const cursor: Cursor = {
    home(): Cursor {
        _write(CSI`H`);
        return this;
    },
    // Cursor Up
    up(line: number = 1): Cursor {
        _write(CSI`${line}A`);
        return this;
    },
    // Cursor Down
    down(line: number = 1): Cursor {
        _write(CSI`${line}B`);
        return this;
    },
    // Cursor Forward
    forward(column: number = 1): Cursor {
        _write(CSI`${column}C`);
        return this;
    },
    // Cursor Back
    backward(column: number = 1): Cursor {
        _write(CSI`${column}D`);
        return this;
    },
    // Cursor Next Line
    nextLine(line: number = 1): Cursor {
        _write(CSI`${line}E`);
        return this;
    },
    // Cursor Previous Line
    previousLine(line: number = 1): Cursor {
        _write(CSI`${line}F`);
        return this;
    },
    // Cursor Horizontal Absolute
    setHorizontal(column: number): Cursor {
        _write(CSI`${column}G`);
        return this;
    },
    setPosition(line: number, column: number): Cursor {
        _write(CSI`${line};${column}H`);
        return this;
    },
    async getPosition(): Promise<CursorPosition> {
        const str = await _readOnce(CSI`6n`);
        const { rows, cols }: RawCursorPosition = (str.match(/\[(?<rows>\d+);(?<cols>\d+)R/)?.groups || {});

        return {
            rows: parseInt(rows || ''),
            cols: parseInt(cols || ''),
        };
    },
    lineUp(): Cursor {
        _write(ESC`M`);
        return this;
    },
    xSavePosition(): Cursor {
        _write(ESC`7`);
        return this;
    },
    xRestorePosition(): Cursor  {
        _write(ESC`8`);
        return this;
    },
    savePosition(): Cursor  {
        _write(CSI`s`);
        return this;
    },
    restorePosition(): Cursor  {
        _write(CSI`u`);
        return this;
    },
};

