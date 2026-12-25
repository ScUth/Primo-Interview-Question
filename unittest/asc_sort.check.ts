import { deepStrictEqual } from "node:assert";
import { test } from "node:test";
import { merge } from "../src";

test("merges descending and ascending collections into ascending order", () => {
    deepStrictEqual(
        merge([1, 3, 5], [2, 4, 6], [9, 8, 7]),
        [1, 2, 3, 4, 5, 6, 7, 8, 9]
    );
});

test("keeps duplicate values from every collection", () => {
    deepStrictEqual(
        merge([2, 2, 4], [2, 5], [4, 3, 2]),
        [2, 2, 2, 2, 3, 4, 4, 5]
    );
});

test("handles empty collections", () => {
    deepStrictEqual(merge([], [1, 3], [2]), [1, 2, 3]);
    deepStrictEqual(merge([], [], []), []);
});