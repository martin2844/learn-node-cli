// board.js
const borderV  = '║';
const borderH  = '═';
const borderTL = '╔';
const borderTR = '╗';
const borderBL = '╚';
const borderBR = '╝';

import { cup, centerPosition, boardOuterSize } from './utils.js';

const cellW = 2;                  // <-- ancho visual por celda (compensa aspecto)
// size = lado interno lógico (25)
export function drawBoard(size, term = { columns: process.stdout.columns, rows: process.stdout.rows }) {
  const [outerW, outerH] = boardOuterSize(size, cellW);
  const [top, left] = centerPosition(outerW, outerH, term.columns, term.rows);
  const out = [];
  // fila superior
  out.push(cup(top, left), borderTL, borderH.repeat(size * cellW), borderTR);
  // filas interiores
  const emptyRow = ' '.repeat(size * cellW);
  for (let y = 0; y < size; y++) {
    out.push(cup(top + 1 + y, left), borderV, emptyRow, borderV);
  }
  // fila inferior
  out.push(cup(top + outerH - 1, left), borderBL, borderH.repeat(size * cellW), borderBR);
  return out.join('');
}

export function getRandomBoardCoordinate(size, cellW, boardTop, boardLeft) {
  const row = Math.floor(Math.random() * size);
  const col = Math.floor(Math.random() * size);
  // Convert logical coordinates to screen coordinates
  const screenRow = boardTop + 1 + row;
  const screenCol = boardLeft + 1 + (col * cellW);
  return { row: screenRow, col: screenCol };
}