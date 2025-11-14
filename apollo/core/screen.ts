import { CSI, _write } from "./core";

export interface Screen {
    eraseAfterCursor(): Screen;
    eraseBeforeCursor(): Screen;
    erase(): Screen;
    eraseAll(): Screen;
};

export const screen: Screen = {
    eraseAfterCursor(): Screen {
        _write(CSI`0J`);
        return this;
    },
    eraseBeforeCursor(): Screen {
        _write(CSI`1J`);
        return this;
    },
    erase(): Screen {
        _write(CSI`2J`);
        return this;
    },
    eraseAll(): Screen {
        _write(CSI`3J`);
        return this;
    },
}