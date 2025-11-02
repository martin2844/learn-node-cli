import { esc, cup, centerPosition, boardOuterSize } from './utils.js';
const startInstructions = `Press enter to start`;
const cellW = 2;

export const displayStartInstructions = (boardSize, cellW = 2) => {
  // Calculate board dimensions and position
  const [outerW, outerH] = boardOuterSize(boardSize, cellW);
  const [boardTop, _boardLeft] = centerPosition(outerW, outerH);
  // Where to display instructions: below the board
  const row = boardTop + outerH + 1; // one row below the board
  // Center horizontally within the board width
  const col = Math.max(1, Math.floor((process.stdout.columns - startInstructions.length) / 2) + 1);
  const out = [];
  out.push(cup(row, col), startInstructions);
  return out.join('');
};

export const displayScore = (score) => {
  //Top Right corner outside the board
  const [outerW, outerH] = boardOuterSize(25, 2);
  const [boardTop, boardLeft] = centerPosition(outerW, outerH);
  const out = [];
  const scoreText = `Score: ${score}`;
  // HEIGHT - boardTop - border - boardLeft width + 25 x 2 which is the right side - score length + 2 for border
  out.push(cup(boardTop - 1, boardLeft + 25*2 - scoreText.length + 2), scoreText);
  return out.join('');
};

export const clearStartInstructions = (boardSize) => {
  const [outerW, outerH] = boardOuterSize(boardSize, cellW);
  const [boardTop, _boardLeft] = centerPosition(outerW, outerH);
  const row = boardTop + outerH + 1;
  const clearLine = ' '.repeat(process.stdout.columns);
  esc(cup(row, 1) + clearLine);
}