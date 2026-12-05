import { Util } from "../util/Util.js";

const buttons: string[] = Util.readTxtAsString("src/day05/input.txt")
    .replaceAll("[", "")
    .replaceAll("]", "")
    .split(" ");

const pressButton = (value: number, button: string): number => {
    let result: number;

    if (button === "bksp") {
        result = Math.floor(value / 10);
    } else if (button === "oct") {
        result = parseInt(value.toString(8), 10);
    } else if (button.startsWith("*")) {
        result = value * Number(button.slice(1));
    } else if (button.startsWith("/")) {
        result = Math.floor(value / Number(button.slice(1)));
    } else if (button.includes("->")) {
        const [from, to] = button.split("->");
        result = Number(value.toString().replaceAll(from, to));
    } else {
        result = Number(value === 0 ? button : `${value}${button}`);
    }

    return result > 9999 ? value : result;
}

const reachable: Set<number> = new Set([0]);
const queue: number[] = [0];
let index: number = 0;

while (index < queue.length) {
    const value: number = queue[index++];

    for (const button of buttons) {
        const result: number = pressButton(value, button);

        if (!reachable.has(result)) {
            reachable.add(result);
            queue.push(result);
        }
    }
}

let sum: number = 0;
for (const value of reachable) {
    sum += value;
}

console.log(`(Part 2) Sum:${sum}`);