import { describe, expect, it } from "vitest";
import { getWeightError } from "../mathUtils/weightError.js";

describe("getWeightError", () => {
  it("Производная ошибки по весу", () => {
    expect(getWeightError(2, -8)).toBe(-16);
    expect(getWeightError(3, -8)).toBe(-24);
  });
});
