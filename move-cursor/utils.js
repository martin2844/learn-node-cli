export const cup = (row, col) => `\x1b[${row};${col}H`;
export const esc = (s) => process.stdout.write(s);

export const clear = () => esc('\x1b[2J');
export const hideCursor = () => esc('\x1b[?25l');