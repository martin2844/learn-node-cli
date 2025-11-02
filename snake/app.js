import { cup, esc, clear, hideCursor } from './utils.js';
import { drawBoard, getRandomBoardCoordinate } from './board.js';
import { displayStartInstructions, displayScore } from './info.js';
import { snake } from './snake.js';

process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.setEncoding('utf8');

let started = false;

clear();
hideCursor();

// Spawn initial food
snake.spawnFood();

const screen = [];
screen.push(drawBoard(25));
screen.push(displayStartInstructions(25));
screen.push(snake.draw());
screen.push(snake.drawFood());
screen.push(displayScore(0));

esc(screen.join(''));
// la idea de cup es que con un solo string que le pasas a la terminal te mueve el cursor
// entonces el board es un array de strings que donde se mete cup se pone el cursor en esa pos
// luego lo stringificamos con join y lo imprimimos con esc y ya esta
process.stdin.on('data', (key) => {
    // salir con Ctrl+C o ESC
    if (key === '\u0003' || key === '\x1b') {
      // cleanup (lo formalizamos abajo en #5)
      esc('\x1b[0m\x1b[?25h\x1b[?1049l\n');
      process.exit(0);
    }

    // If key is enter and not started start
    if(key === "\r" && !started) {
      started = true;
    }

});
// si querés que se mantenga centrado al redimensionar:
process.on('SIGWINCH', () => {
  esc(drawBoard(25));
});
