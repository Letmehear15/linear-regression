import { writeFile } from "node:fs/promises";
import type { MinMaxColumn } from "./model.js";

export interface ModelParameters {
  weights: number[];
  bias: number;
  minMaxColumn: MinMaxColumn;
}

export const saveModel = async (parameters: ModelParameters): Promise<void> => {
  const contents = `${JSON.stringify(parameters, null, 2)}\n`;
  await writeFile(
    new URL("../../model.json", import.meta.url),
    contents,
    "utf8",
  );
};
