// ¿Qué es una “escape sequence” ANSI?
// Los terminales entienden comandos especiales que empiezan con el byte ESC (\x1b) seguido de [ y parámetros. Ejemplos:
// \x1b[2J → limpiar la pantalla
// \x1b[?25l → ocultar cursor
// \x1b[10;5H → mover cursor a fila 10, columna 5 (CUP)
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
  // borrar la posición anterior - la cantidad de espacios
  out.push(cup(prevRow, prevCol), ' '.repeat(text.length));
  // dibujar en la posición nueva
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
    // salir con Ctrl+C o ESC
    if (key === '\u0003' || key === '\x1b') {
      // cleanup (lo formalizamos abajo en #5)
      esc('\x1b[0m\x1b[?25h\x1b[?1049l\n');
      process.exit(0);
    }
  
    // flechas: ↑ ↓ ← →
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
    else return; // otras teclas: ignorar
  
    // límites según tamaño actual de la terminal (no usamos W/H fijos)
    const curH = process.stdout.rows;
    const curW = process.stdout.columns;
    if (row < 1) row = 1;
    if (col < 1) col = 1;
    if (row > curH) row = curH;
    if (col > curW - text.length) col = curW - text.length; // la cantidad de espacios del texto
  
    drawStep();
  });


// primer frame
drawStep();

esc(cup(row, col));
esc('Codigomate');