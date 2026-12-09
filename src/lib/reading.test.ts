import { describe, expect, test } from "bun:test";
import { progressPercent, readingMinutes } from "./reading";

describe("readingMinutes", () => {
  test("rounds to the nearest minute", () => {
    expect(readingMinutes(660)).toBe(3);
    expect(readingMinutes(770)).toBe(4);
  });

  test("never reports zero for a non-empty passage", () => {
    expect(readingMinutes(1)).toBe(1);
  });

  test("returns zero for invalid input", () => {
    expect(readingMinutes(0)).toBe(0);
    expect(readingMinutes(-5)).toBe(0);
    expect(readingMinutes(Number.NaN)).toBe(0);
    expect(readingMinutes(500, 0)).toBe(0);
  });
});

describe("progressPercent", () => {
  test("rounds to a whole percent", () => {
    expect(progressPercent(62, 100)).toBe(62);
    expect(progressPercent(1, 3)).toBe(33);
  });

  test("clamps to 0..100", () => {
    expect(progressPercent(-10, 100)).toBe(0);
    expect(progressPercent(150, 100)).toBe(100);
  });

  test("returns zero when the total is unusable", () => {
    expect(progressPercent(10, 0)).toBe(0);
    expect(progressPercent(10, Number.NaN)).toBe(0);
  });
});
