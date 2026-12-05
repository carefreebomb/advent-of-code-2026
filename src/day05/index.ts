import { Util } from "../util/Util.js";

const buttons: string[] = Util.readTxtAsString("src/day05/input.txt")
    .replaceAll("[", "")
    .replaceAll("]", "")
    .split(" ");

const pressButton = (value: number, button: string): number => {
    if (button === "bksp") {
        return Math.floor(value / 10);
    }

    if (button === "oct") {
        return parseInt(value.toString(8), 10);
    }

    if (button.startsWith("*")) {
        return value * Number(button.slice(1));
    }

    if (button.startsWith("/")) {
        return Math.floor(value / Number(button.slice(1)));
    }

    if (button.includes("->")) {
        const [from, to] = button.split("->");
        return Number(value.toString().replaceAll(from, to));
    }

    return Number(value === 0 ? button : `${value}${button}`);
}

const reachable: Set<number> = new Set([0]);

for (let i: number = 0; i < 3; i++) {
    const currentNumbers: number[] = [...reachable];

    for (const current of currentNumbers) {
        for (const button of buttons) {
            reachable.add(pressButton(current, button));
        }
    }
}

let sum: number = 0;
for (const value of reachable) {
    sum += value;
}

console.log(`(Part 1) Sum:${sum}`);