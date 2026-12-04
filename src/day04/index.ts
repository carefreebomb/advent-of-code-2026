import { Util } from "../util/Util.js";

const input: string = Util.readTxtAsTrimmedString("src/day04/input.txt");

const getMinInstructions = (barcode: string): number => {
    const uniqueCharacters: Set<string> = new Set(barcode.replaceAll("?", ""));
    const uniqueCount: number = Math.max(1, uniqueCharacters.size);

    for (let min: number = uniqueCount; min < barcode.length; min++) {
        const instructions: string[] = [];
        let isValid: boolean = true;

        for (let i: number = 0; i < barcode.length; i++) {
            const color: string = barcode[i];

            if (color === "?") { continue; }

            const position: number = i % min;

            if (instructions[position] === undefined) {
                instructions[position] = color;
            } else if (instructions[position] !== color) {
                isValid = false;
                break;
            }
        }
        if (isValid) { return min; }
    }
    return barcode.length;
}

const minInstructions: number = getMinInstructions(input);

console.log(`(Part 2) Minimum: ${minInstructions}`);