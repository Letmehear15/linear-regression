import { describe, expect, it } from "vitest";
import { getPredict } from "../mathUtils/predict.js";

describe("getPredict", () => {
  it("Предсказание функции", () => {
    expect(getPredict(2, 5, 0)).toBe(10);
    expect(getPredict(2, 1.16, 0)).toBe(2.32);
    expect(getPredict(8, 3, 0)).toBe(24);
  });
});
