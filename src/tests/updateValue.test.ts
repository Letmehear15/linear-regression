import { describe, expect, it } from "vitest";
import { getUpdatedValue } from "../mathUtils/updateValue.js";

describe("getUpdatedValue", () => {
  it("Новый вес", () => {
    expect(getUpdatedValue(1, 56)).toBe(0.944);
    expect(getUpdatedValue(2, 84)).toBe(1.916);
    expect(getUpdatedValue(2, -84)).toBe(2.084);
  });
});
