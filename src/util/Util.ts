import { readFileSync } from "node:fs";

export class Util {
    public static readTxtAsArray(file: string): string[] {
        return readFileSync(file, "utf-8")
            .trimEnd()
            .split(/\r?\n/);
    }

    public static readTxtAsString(file: string): string {
        return readFileSync(file, "utf-8");
    }

    public static readTxtAsTrimmedString(file: string): string {
        return readFileSync(file, "utf-8")
            .replace(/\r?\n/g, "")
            .trim();
    }
}