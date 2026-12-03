import { Util } from "../util/Util.js";

const example1: string = "roygbv";
const example2: string = "vbgyor";
const example3: string = "vvvvvv";
const example4: string = "vrvbvg";
const example5: string = "groovyyoyo";
const example6: string = "roygbvroygbvroygbv";
const inputSequence: string = Util.readTxtAsString("src/day02/input.txt");

let targetColors: string[] = [...inputSequence];

const waypoints: string = "roygbv";
const length: number = waypoints.length;
let totalDistance: number = 0;
let startColor: string = "r";

const getDistance = (startChar: string, targetChar: string): number => {
    const startIndex: number = waypoints.indexOf(startChar);
    const targetIndex: number = waypoints.indexOf(targetChar);
    return ((targetIndex - startIndex + length) % length) || length;
}

for (const targetColor of targetColors) {
    totalDistance += getDistance(startColor, targetColor);
    startColor = targetColor;
}

console.log(`(Part 1) Distance: ${totalDistance}`);

const colorCounts: Map<string, number> = new Map<string, number>();
for (const color of targetColors) {
    const count: number = colorCounts.get(color) ?? 0;
    colorCounts.set(color, count + 1);
}

startColor = "r";
let longestPath: string = "";
while (colorCounts.size > 0) {
    let nextColor: string = "";
    let maxDistance: number = -1;

    for (const [color] of colorCounts) {
        const distance = getDistance(startColor, color);
        if (distance > maxDistance) {
            maxDistance = distance;
            nextColor = color;
        }
    }
    longestPath += nextColor.repeat(colorCounts.get(nextColor)!);
    colorCounts.delete(nextColor);
    startColor = nextColor;
}

startColor = "r";
totalDistance = 0;
targetColors = [...longestPath];

for (const targetColor of targetColors) {
    totalDistance += getDistance(startColor, targetColor);
    startColor = targetColor;
}

console.log(`(Part 2) Distance: ${totalDistance}`);