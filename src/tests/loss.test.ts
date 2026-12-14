import { describe, expect, it } from "vitest";
import { getDerivativeLoss, getLoss } from "../mathUtils/loss.js";

describe("getLoss", () => {
  it("нулевая ошибка", () => {
    expect(getLoss(3, 3)).toBe(0);
  });

  it("вернет ошибку", () => {
    expect(getLoss(5, 2)).toBe(9);
    expect(getLoss(2, 5)).toBe(9);
  });

  it("Производная ошибки отрицательная", () => {
    expect(getDerivativeLoss(7, 10)).toBe(-6);
    expect(getDerivativeLoss(16, 20)).toBe(-8);
  });

  it("Производная ошибки положительная", () => {
    expect(getDerivativeLoss(24, 18)).toBe(12);
    expect(getDerivativeLoss(37, 30)).toBe(14);
  });
});
