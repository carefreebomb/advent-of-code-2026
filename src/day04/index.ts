import { Util } from "../util/Util.js";

const input: string[] = Util.readTxtAsArray("src/day04/input.txt");

const getMinInstructions = (barcode: string): number => {
    const uniqueCharacters: Set<string> = new Set(barcode.replaceAll("?", ""));
    const uniqueCount: number = Math.max(1, uniqueCharacters.size);

    for (let min: number = uniqueCount; min < barcode.length; min++) {
        let isValid: boolean = true;
        const instructions: string[] = Array(min).fill("?");

        for (let i: number = 0; i < barcode.length; i++) {
            if (barcode[i] === "?") { continue; }

            const position: number = i % min;

            if (instructions[position] === "?") {
                instructions[position] = barcode[i];
            } else if (instructions[position] !== barcode[i]) {
                isValid = false;
                break;
            }
        }

        if (isValid) { 
            return min; }
    }
    return barcode.length;
}

let totalInstructions: number = 0;
for (let i: number = 0; i < input.length; i++) {
    totalInstructions += getMinInstructions(input[i]);
}

console.log(`(Part 1) Total: ${totalInstructions}`);