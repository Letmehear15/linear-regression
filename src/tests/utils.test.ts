import { describe, expect, it } from "vitest";
import { formatNumberWithSpaces } from "../utils.js";

describe("formatNumberWithSpaces", () => {
  it("groups thousands with spaces without changing fractional digits", () => {
    expect(formatNumberWithSpaces(1234567.25)).toBe("1 234 567.25");
  });
});
