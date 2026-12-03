import { Util } from "../util/Util.js";

const example1: string = "roygbv";
const example2: string = "vbgyor";
const example3: string = "vvvvvv";
const inputSequence: string = Util.readTxtAsString("src/day02/input.txt");

const targetColors: string[] = [...inputSequence];

const waypoints: string = "roygbv";
const length: number = waypoints.length;
let totalDistance: number = 0;
let startColor: string = "r";

for (const targetColor of targetColors) {
    const startIndex: number = waypoints.indexOf(startColor);
    const targetIndex: number = waypoints.indexOf(targetColor);
    totalDistance += ((targetIndex - startIndex + length) % length) || length;
    startColor = targetColor;
}

console.log(`(Part 1) Distance: ${totalDistance}`);