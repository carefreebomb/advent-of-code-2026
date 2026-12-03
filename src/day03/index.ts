import { Util } from "../util/Util.js";

const example1: string[] = ["#...#", ".....", ".....", ".....", "#...#"]; // 4 trees, 1 square
const example2: string[] = [".#..#", ".....", ".....", ".#..#", "....."]; // 4 trees, 1 square
const example3: string[] = [".....", ".....", ".##..", ".##..", "....."]; // 4 trees, 1 square
const example4: string[] = ["#.###", ".##.#", "##.##", ".#.#.", ".##.#"]; // 16 trees, 1 square
const example5: string[] = ["#..#", ".##.", ".##.", "#..#"]; // 8 trees, 2 squares
const example6: string[] = ["#...#", ".....", "..#.#", ".....", "#.#.#"] // 7 trees, 2 squares
const example7: string[] = ["#...#..", ".......", "..#...#", ".......", "#...#..", ".......", "..#...#"]; // 8 trees, 2 squares
const example8: string[] = [".##..", ".##.#", ".....", "#.##.", "..##."]; // 10 trees, 2 squares
const example9: string[] = ["#.#.#", ".....", "#.#.#", ".....", "#.#.#"]; // 9 trees, 5 squares
const example10: string[] = ["#####", "#####", "#####", "#####", "#####"]; // 25 trees, 30 squares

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
let squareCount: number = 0;
for (let i: number = 0; i < treeArray.length; i++) {
    for (let j: number = i + 1; j < treeArray.length; j++) {
        const [x1, y1] = treeArray[i].split(",").map(Number);
        const [x2, y2] = treeArray[j].split(",").map(Number);

        const width: number = Math.abs(y2 - y1);

        if (x1 !== x2 || y1 >= y2) { continue; }

        if (trees.has(`${x1 + width},${y1}`) && trees.has(`${x2 + width},${y2}`)) {
            squareCount++;
        }
    }
}

console.log(`(Part 1) Trees: ${trees.size}, Squares: ${squareCount}`);
