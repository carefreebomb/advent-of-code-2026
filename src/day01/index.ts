import { Util } from "../util/Util.js";

const exampleList: number[] = [57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76];
const inputList: number[] = Util.readTxtAsArray("src/day01/input.txt").map(Number);

const countMap: Map<number, number> = new Map<number, number>();

for (const id of inputList) {
    const idCount: number = countMap.get(id) ?? 0;
    countMap.set(id, idCount + 1);
}

const getRankedIds = (countMap: Map<number, number>, descending: boolean = true): number[] => {
    return Array.from(countMap)
        .sort((a, b) => descending ? b[1] - a[1] : a[1] - b[1])
        .slice(0, 3)
        .map(([id]) => id);
}

const mostUsed = getRankedIds(countMap);
const leastUsed = getRankedIds(countMap, false);

const mostUsedProduct: number = mostUsed[0] * mostUsed[1] * mostUsed[2];
const leastUsedProduct: number = leastUsed[0] * leastUsed[1] * leastUsed[2];

console.log(`(Part 1) Most used product: ${mostUsedProduct}`);
console.log(`(Part 2) Least used product: ${leastUsedProduct}`);