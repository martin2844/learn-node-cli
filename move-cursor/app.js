// What is an ANSI escape sequence?
// Terminals understand special commands that start with the ESC byte (\x1b) followed by [ and parameters. Examples:
// \x1b[2J → clear the screen
// \x1b[?25l → hide cursor
// \x1b[10;5H → move cursor to row 10, column 5 (CUP)
import { cup, esc, clear, hideCursor } from './utils.js';

// Make console detect keypresses
process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.setEncoding('utf8');

const W = process.stdout.columns;
const H = process.stdout.rows;

// CUP - Cursor Position
const middle = (cols, rows) => [Math.floor(rows / 2), Math.floor(cols / 2)];

// Clear screen
clear();
// Hide cursor
hideCursor();

let [row, col] = middle(W, H);

// console.log('stdin isTTY?', process.stdin.isTTY);

let prevRow = row;
let prevCol = col;
const text = 'Codigomate';

function drawStep() {
  const out = [];
  // clear the previous position - the amount of spaces
  out.push(cup(prevRow, prevCol), ' '.repeat(text.length));
  // draw at the new position
  out.push(cup(row, col), text);
  // print the board
  esc(out.join(''));
  prevRow = row;
  prevCol = col;
}

const colors = ['\x1b[31m', '\x1b[32m', '\x1b[33m', '\x1b[34m', '\x1b[35m', '\x1b[36m', '\x1b[37m'];
let currColor = 0;

// Listen for keypresses
process.stdin.on('data', (key) => {
    // exit with Ctrl+C or ESC
    if (key === '\u0003' || key === '\x1b') {
      // cleanup (we'll formalize this below in #5)
      esc('\x1b[0m\x1b[?25h\x1b[?1049l\n');
      process.exit(0);
    }
  
    // arrows: ↑ ↓ ← →
    if (key === '\x1b[A') row--;        // up
    else if (key === '\x1b[B') row++;   // down
    else if (key === '\x1b[D') col--;   // left
    else if (key === '\x1b[C') col++;   // right
    // If key is c - change color
    else if (key === 'c') {
      currColor = (currColor + 1) % colors.length;
      // change color
      esc(colors[currColor]);
    }
    else return; // other keys: ignore
  
    // limits according to current terminal size (we don't use fixed W/H)
    const curH = process.stdout.rows;
    const curW = process.stdout.columns;
    if (row < 1) row = 1;
    if (col < 1) col = 1;
    if (row > curH) row = curH;
    if (col > curW - text.length) col = curW - text.length; // the amount of spaces in the text
  
    drawStep();
  });


// first frame
drawStep();

esc(cup(row, col));
esc('Codigomate');