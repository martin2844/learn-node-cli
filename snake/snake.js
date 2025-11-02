// snake.js
// State + rendering for the snake using a logical grid (row/col indices).
// Converts to screen positions so we never overwrite the border and we
// always erase/draw whole cells (cellW chars each).

import { esc, cup, centerPosition, boardOuterSize } from './utils.js';

// ───────────────────────────────────────────────────────────────────────────────
// Board/grid configuration
const SIZE  = 25; // logical side length (must match app.js/board.js)
const CELLW = 2;  // terminal chars per logical cell (aspect compensation)

// Center board and derive the inner (playable) top-left corner.
const [outerW, outerH]      = boardOuterSize(SIZE, CELLW);
const [boardTop, boardLeft] = centerPosition(outerW, outerH);
const innerTop  = boardTop + 1;       // first playable row on screen
const innerLeft = boardLeft + 1;      // first playable col on screen

// Logical -> screen conversion. Each logical col is CELLW chars wide.
const toScreenRow = (rowIdx) => innerTop  + rowIdx;
const toScreenCol = (colIdx) => innerLeft + colIdx * CELLW;

// ───────────────────────────────────────────────────────────────────────────────
// Visual tokens
const CELL  = '█'.repeat(CELLW); // full-width block for one logical cell
const EMPTY = ' '.repeat(CELLW); // exact-width eraser for a cell
const FOOD  = 'o';               // 1 char is fine; aligns to cell's left edge

// Minimal snake state: a single-row span with a head and horizontal body.
const snakeParts = {
  head: CELL,
  body: CELL,
  food: FOOD,
  bodyLength: 0, // number of body cells behind the head (0 => only head)
};

// Logical head position (row/col indices 0..SIZE-1). Start centered.
let snakeHead = {
  rowIdx: Math.floor(SIZE / 2),
  colIdx: Math.floor(SIZE / 2),
};

// Food stored in screen coords for quick draw.
let foodPosition = null;

// ───────────────────────────────────────────────────────────────────────────────
// Helpers

// Wrap a logical column index into [0, SIZE-1].
const wrapCol = (c) => ((c % SIZE) + SIZE) % SIZE;

/**
 * drawSpan(rowIdx, startColIdx, length)
 * Draws `length` logical cells starting at `startColIdx` on `rowIdx`,
 * splitting into two writes if the span wraps past SIZE-1 to 0.
 */
const drawSpan = (rowIdx, startColIdx, length, glyph) => {
  if (length <= 0) return '';

  // Normalize inputs
  const row = toScreenRow(rowIdx);
  const start = wrapCol(startColIdx);

  const firstLen = Math.min(length, SIZE - start); // up to right edge
  const secondLen = length - firstLen;             // remainder from 0

  let out = '';

  // First chunk: [start .. start+firstLen-1]
  out += cup(row, toScreenCol(start)) + glyph.repeat(firstLen);

  // Wrapped chunk (if any): [0 .. secondLen-1]
  if (secondLen > 0) {
    out += cup(row, toScreenCol(0)) + glyph.repeat(secondLen);
  }
  return out;
};

// ───────────────────────────────────────────────────────────────────────────────
// Rendering

/**
 * drawSnake()
 * Renders the snake span on its row. The span covers:
 * [ head.colIdx - bodyLen  ...  head.colIdx ] in logical indices,
 * possibly wrapping around the left edge.
 *
 * We draw BODY for `bodyLen` cells, followed by one HEAD cell.
 * If the span wraps, we split each draw accordingly.
 */
const drawSnake = () => {
  const { rowIdx, colIdx } = snakeHead;

  // Leftmost logical column of the span
  const leftColIdx = wrapCol(colIdx - snakeParts.bodyLength);

  // 1) Body: bodyLength cells starting at leftColIdx
  const bodyStr = drawSpan(rowIdx, leftColIdx, snakeParts.bodyLength, snakeParts.body);

  // 2) Head: 1 cell at head col (separate so you can style head differently)
  const headStr = cup(toScreenRow(rowIdx), toScreenCol(colIdx)) + snakeParts.head;

  return bodyStr + headStr;
};

/**
 * drawFood()
 * Returns escape sequence to draw food if present.
 */
const drawFood = () => {
  if (!foodPosition) return '';
  return cup(foodPosition.row, foodPosition.col) + snakeParts.food;
};

// ───────────────────────────────────────────────────────────────────────────────
// Movement (right-only)

/**
 * move()
 * Steps the head right by one logical cell (with wrap), and clears exactly
 * one logical tail cell that falls out of the previous span.
 *
 * Tail cell to clear (in logical indices):
 *   oldSpan: [oldCol - bodyLen, ..., oldCol]
 *   newSpan: [oldCol + 1 - bodyLen, ..., oldCol + 1]
 *   leaving: oldCol - (bodyLen + 1)  (wrap this index!)
 */
const move = () => {
  const { rowIdx, colIdx: oldCol } = snakeHead;

  // Compute the leaving tail logical col and clear that cell (wrapped).
  const tailColIdx = wrapCol(oldCol - (snakeParts.bodyLength + 1));
  esc(cup(toScreenRow(rowIdx), toScreenCol(tailColIdx)) + EMPTY);

  // Advance head one logical cell to the right (wrapped).
  snakeHead.colIdx = wrapCol(oldCol + 1);
};

// ───────────────────────────────────────────────────────────────────────────────
// Food

/**
 * spawnFood()
 * Picks a random logical cell; store its screen coords for quick draw.
 */
const spawnFood = () => {
  const r = Math.floor(Math.random() * SIZE);
  const c = Math.floor(Math.random() * SIZE);
  foodPosition = { row: toScreenRow(r), col: toScreenCol(c) };
};

const getFoodPosition = () => foodPosition;

// ───────────────────────────────────────────────────────────────────────────────
// Public API
export const snake = {
  getPosition: () => ({
    Y: toScreenRow(snakeHead.rowIdx),
    X: toScreenCol(snakeHead.colIdx),
  }),
  draw: drawSnake,
  drawFood,
  move,
  spawnFood,
  getFoodPosition,
};
