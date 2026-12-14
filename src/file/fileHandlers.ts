import fs from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "csv-parse/sync";
import type { CaliforniaHousingScv } from "../data/model.js";

const projectRoot = fileURLToPath(new URL("../../", import.meta.url));

export const getParsedCsv = (paths: string[], recordSize?: number) => {
  const fileContent = getFileSync(paths);

  const records = parse<CaliforniaHousingScv>(fileContent, {
    columns: true,
    skip_empty_lines: true,
    cast: true,
  }).filter((row) =>
    Object.values(row).every(
      (val) => typeof val === "number" && !Number.isNaN(val),
    ),
  );

  return recordSize ? records.slice(0, recordSize) : records;
};

export const getFileSync = (paths: string[]) => {
  const fileContent = fs.readFileSync(resolve(projectRoot, ...paths), "utf-8");

  if (!fileContent) {
    return "";
  }

  return fileContent;
};
