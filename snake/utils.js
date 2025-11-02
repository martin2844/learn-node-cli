export const cup = (row, col) => `\x1b[${row};${col}H`;
export const esc = (s) => process.stdout.write(s);

export const clear = () => esc('\x1b[2J');
export const hideCursor = () => esc('\x1b[?25l');

// Returns [top, left] to center a box of given width/height in the terminal
export const centerPosition = (boxWidth, boxHeight, termCols = process.stdout.columns, termRows = process.stdout.rows) => {
    const left = Math.max(1, Math.floor((termCols - boxWidth) / 2) + 1);
    const top  = Math.max(1, Math.floor((termRows - boxHeight) / 2) + 1);
    return [top, left];
};

// Returns [outerW, outerH] for a (square) board, given logical size and cellW (default 2)
export const boardOuterSize = (size, cellW = 2) => {
    const innerW = size * cellW;
    const innerH = size;
    const outerW = innerW + 2;
    const outerH = innerH + 2;
    return [outerW, outerH];
};
