import { Util } from "../util/Util.js";

const input: string[] = Util.readTxtAsArray("src/day03/input.txt");
const grid: string[] = input;

const trees: Set<string> = new Set<string>();
for (let x: number = 0; x < grid.length; x++) {
    for (let y: number = 0; y < grid[x].length; y++) {
        if (grid[x][y] === "#") {
            trees.add(`${x},${y}`);
        }
    }
}

const treeArray: string[] = Array.from(trees);
const squares: Set<string> = new Set<string>();
// Checks in pairs of potential diagonal (not adjacent) points
for (let i: number = 0; i < treeArray.length; i++) {
    for (let j: number = i + 1; j < treeArray.length; j++) {
        const [x1, y1] = treeArray[i].split(",").map(Number);
        const [x2, y2] = treeArray[j].split(",").map(Number);

        const dx: number = x2 - x1;
        const dy: number = y2 - y1;

        // c = ((x1 + x2) / 2 , (y1 + y2) / 2))
        const centerX: number = (x1 + x2) / 2;
        const centerY: number = (y1 + y2) / 2;

        // Rotate clockwise
        const x3: number = centerX + (dy / 2);
        const y3: number = centerY - (dx / 2);
        // Rotate counterclockwise
        const x4: number = centerX - (dy / 2);
        const y4: number = centerY + (dx / 2);

        if (![x3, y3, x4, y4].every(Number.isInteger)) { continue; }

        if (!trees.has(`${x3},${y3}`) || !trees.has(`${x4},${y4}`)) { continue; }

        const uniqueSquare: string = [
            `(${x1},${y1})`,
            `(${x2},${y2})`,
            `(${x3},${y3})`,
            `(${x4},${y4})`
        ].sort().join(",");

        squares.add(uniqueSquare);
    }
}

console.log(`Trees: ${trees.size}, Squares: ${squares.size}`);