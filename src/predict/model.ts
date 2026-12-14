import type { MinMaxColumn } from "../data/model.js";

export interface Model {
  weights: number[];
  bias: number;
  minMaxColumn: MinMaxColumn;
}
