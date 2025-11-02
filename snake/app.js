import { cup, esc, clear, hideCursor } from './utils.js';
import { drawBoard } from './board.js';
import { displayStartInstructions, displayScore, clearStartInstructions  } from './info.js';
import { snake } from './snake.js';

process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.setEncoding('utf8');

let started = false;
let gameInterval

clear();
hideCursor();

// Spawn initial food
snake.spawnFood();

const screen = [];
screen.push(drawBoard(25));
screen.push(displayStartInstructions(25, started));
screen.push(snake.draw());
screen.push(snake.drawFood());
screen.push(displayScore(0));

esc(screen.join(''));
// The idea of cup is that with a single string you pass to the terminal, it moves the cursor
// So the board is an array of strings where cup is used to position the cursor at that location
// Then we stringify it with join and print it with esc and that's it
process.stdin.on('data', (key) => {
    // exit with Ctrl+C or ESC
    if (key === '\u0003' || key === '\x1b') {
      // cleanup (we'll formalize this below in #5)
      esc('\x1b[0m\x1b[?25h\x1b[?1049l\n');
      process.exit(0);
    }

    // If key is enter and not started start
    if(key === "\r" && !started) {
      started = true;
      // clear the line
      clearStartInstructions(25);

      gameInterval = setInterval(() => {
        snake.move()
        esc(snake.draw())
      }, 150)
    }

});
// If you want it to remain centered when resizing:
process.on('SIGWINCH', () => {
  esc(drawBoard(25));
});
