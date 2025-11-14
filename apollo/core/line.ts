import { CSI, _write } from "./core";

export interface Line {
    eraseAfterCursor(): Line;
    eraseBeforeCursor(): Line;
    eraseAll(): Line;
}

export const line: Line = {
    eraseAfterCursor(): Line  {
        _write(CSI`0K`);
        return this;
    },
    eraseBeforeCursor(): Line  {
        _write(CSI`1K`);
        return this;
    },
    eraseAll(): Line  {
        _write(CSI`2K`);
        return this;
    },

};