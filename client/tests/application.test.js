import { describe, expect, it } from "vitest";

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

describe("leap years", () => {
  it("returns false for default years", () => {
    expect(isLeapYear(2025)).toBe(false); // 2025 is not a leap year
  });

  it("returns true for leap years", () => {
    expect(isLeapYear(2024)).toBe(true); // 2024 is a leap year
  });

  it("returns false for century years that are not divisible by 400", () => {
    expect(isLeapYear(1900)).toBe(false); // 1900 is not a leap year
  });

  it("returns true for century years divisible by 400", () => {
    expect(isLeapYear(2000)).toBe(true); // 2000 is a leap year
  });
});
