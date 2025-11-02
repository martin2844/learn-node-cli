import { cup, centerPosition, boardOuterSize } from './utils.js';
const startInstructions = `Press enter to start`;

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
  console.log(boardTop);
  const out = [];
  const scoreText = `Score: ${score}`;
  // ALTURA - boarTOP - el borde - Ancho board left + 25 x 2 que es el lado derecho - el largo del score + 2 del borde
  out.push(cup(boardTop - 1, boardLeft + 25*2 - scoreText.length + 2), scoreText);
  return out.join('');
};