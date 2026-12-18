import { test } from "node:test";
import assert from "node:assert/strict";
import { applyMotion } from "./vim-motions.ts";

const text = 'const user = { name: "ana" }';

test("h & l limits", () => {
    assert.equal(applyMotion(text, 0, "h"), 0);
    assert.equal(applyMotion(text, 0, "l"), 1);
    assert.equal(applyMotion(text, text.length - 1, "l"), text.length - 1);
});

test("w go to the beginning of the next world", () => {
    assert.equal(applyMotion(text, 0, "w"), 6);
});

test("b go to the beginning of the prev world", () => {
    assert.equal(applyMotion(text, 6, "b"), 0);
});


test("e go to the end of the current or next world", () => {
    assert.equal(applyMotion(text, 0, "e"), 4);
});

test("0 & $ go to the limits", () => {
    assert.equal(applyMotion(text, 0, "$"), text.length - 1);
    assert.equal(applyMotion(text, text.length - 1, "0"), 0);
});

test("unrecognized key", () => {
    assert.equal(applyMotion(text, 0, "x"), 0);
});
