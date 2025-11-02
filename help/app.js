// ALL OF THIS IS NEEDED TO TURN STDOUT TO RAW MODE AND BE ABLE TO MANIPULATE it
process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.setEncoding('utf8');

// UNDERSTANDING CUP - CUrsor Position.
export const cup = (row, col) => `\x1b[${row};${col}H`;
export const esc = (s) => process.stdout.write(s);

export const clear = () => esc('\x1b[2J');
export const hideCursor = () => esc('\x1b[?25l');

// SCREEN HEIGHT is the amount of rows
const H = process.stdout.rows;

// Screen width are the amount of columns
const W = process.stdout.columns;

const dimensions = `H${H}, W${W}`

// COORDINATES ON THE OTHER HAND - X traverses WIDTH
// Y traverses H. 

// CUP is a string that determines where to place anything.
// BUT BEFORE USING IT WE SHOULD CLEAR THE SCREEN.

clear()
hideCursor()

//PRINT xxxxxx on x and y axis
const out = []
for(let i =1; i <= H; i++) {
    out.push(cup(i,1), "y")
}

for(let j =1; j <= W; j++) {
    if(j == 1) {
        out.push(cup(1,j), "o")
    } else {
    out.push(cup(1,j), "x")
    }
}

out.push(cup(23,23), "y23,x23")
out.push(cup(10,35), "y10,x35")
out.push(cup(40, 25), "y40, x25")
out.push(cup(40, 125), "y40, x125")


process.stdin.on('data', (key) => {
    // exit with Ctrl+C or ESC
    if (key === '\u0003' || key === '\x1b') {
      // cleanup (we'll formalize this below in #5)
      esc('\x1b[0m\x1b[?25h\x1b[?1049l\n');
      process.exit(0);
    }
});

esc(out.join(""))


