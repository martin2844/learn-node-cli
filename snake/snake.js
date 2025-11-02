import { cup, centerPosition, boardOuterSize } from './utils.js';

const HEAD = '█';
const BODY = '█';
const FOOD = 'o';

const snakeParts = {
  head: HEAD,
  body: BODY,
  food: FOOD,
  bodyLength: 0,
};

let foodPosition = null;

// --- Board/grid parameters ---
const size = 25;      // logical board size (should match app.js and board.js)
const cellW = 2;      // visual width per cell (should match board.js)
const [outerW, outerH] = boardOuterSize(size, cellW);
const [boardTop, boardLeft] = centerPosition(outerW, outerH);

// --- Calculate center of the grid (logical coordinates within the border) ---
const headRow = boardTop + 1 + Math.floor(size / 2);         // +1 for upper border
const headCol = boardLeft + 1 + Math.floor((size * cellW) / 2); // +1 for left border

let snakeHeadPosition = {
    Y: headRow,
    X: headCol,
};

const drawSnake = () => {
    const out = [];
    out.push(cup(snakeHeadPosition.Y, snakeHeadPosition.X -1), snakeParts.body.repeat(snakeParts.bodyLength), snakeParts.head);
    return out.join('');
}

const drawFood = () => {
    if (!foodPosition) return '';
    return cup(foodPosition.row, foodPosition.col) + snakeParts.food;
}

const spawnFood = () => {
    // For now, generate food synchronously within the board bounds
    const maxRow = size - 1;
    const maxCol = size - 1;
    const randomRow = Math.floor(Math.random() * maxRow);
    const randomCol = Math.floor(Math.random() * maxCol);

    foodPosition = {
        row: boardTop + 1 + randomRow,
        col: boardLeft + 1 + (randomCol * cellW)
    };
}

const getFoodPosition = () => foodPosition;

export const snake = {
    getPosition: () => snakeHeadPosition,
    draw: drawSnake,
    drawFood: drawFood,
    spawnFood: spawnFood,
    getFoodPosition: getFoodPosition,
}
