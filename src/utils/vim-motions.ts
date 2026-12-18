export const MOTIONS: readonly string[] = ["h", "l", "w", "b", "e", "0", "$"];

type CharClass = "word" | "punct" | "space";
function charClass(c: string | undefined): CharClass {
    if (c === undefined || /\s/.test(c)) return "space";
    return /\w/.test(c) ? "word" : "punct";
}

export function applyMotion(text: string, cursor: number, key: string): number {
    switch (key) {
        case "h":
            return Math.max(0, cursor - 1);
        case "l":
            return Math.min(text.length - 1, cursor + 1);
        case "0":
            return 0;
        case "$":
            return text.length - 1;
        case "w": {
            let i = cursor;
            const cls = charClass(text[i]);
            if (cls !== "space") {
                while (i < text.length && charClass(text[i]) === cls) i++;
            }
            while (i < text.length && charClass(text[i]) === "space") i++;
            return Math.min(i, text.length - 1);
        }
        case "b": {
            let i = cursor - 1;
            while (i > 0 && charClass(text[i]) === "space") i--;
            if (i < 0) return 0;
            const cls = charClass(text[i]);
            while (i > 0 && charClass(text[i - 1]) === cls) i--;
            return i;
        }
        case "e": {
            let i = cursor;
            const startCls = charClass(text[i]);
            if (startCls !== "space" && charClass(text[i + 1]) === startCls) {
                while (i + 1 < text.length && charClass(text[i + 1]) === startCls) i++;
                return i;
            }
            i++;
            while (i < text.length && charClass(text[i]) === "space") i++;
            if (i >= text.length) return Math.max(0, text.length - 1);
            const cls = charClass(text[i]);
            while (i + 1 < text.length && charClass(text[i + 1]) === cls) i++;
            return i;
        }
        default:
            return cursor;
    }
}
