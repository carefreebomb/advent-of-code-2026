import { readFileSync } from "node:fs";

export class Util {
    public static readInputTxt(file: string): string[] {
        return readFileSync(file, "utf-8")
            .trimEnd()
            .split(/\r?\n/);
    }
}